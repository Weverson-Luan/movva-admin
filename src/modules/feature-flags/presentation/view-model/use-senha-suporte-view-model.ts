/**
 * IMPORTS
 */
import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback, useEffect, useMemo, useState } from "react";
import { type Control, useForm } from "react-hook-form";
import { useSearchParams } from "react-router";
import { useEmpresasAtivas } from "@/modules/empresas/presentation/hooks/use-empresas-ativas";
import { useDefinirSenhaSuporte } from "@/modules/feature-flags/presentation/hooks/use-definir-senha-suporte";
import { useSenhaSuporte } from "@/modules/feature-flags/presentation/hooks/use-senha-suporte";
import {
  type SenhaSuporteFormData,
  senhaSuporteSchema,
} from "@/modules/feature-flags/presentation/schemas/senha-suporte.schema";
import type { OpcaoEmpresa } from "@/modules/feature-flags/presentation/view-model/use-feature-flags-view-model";
import { useSessionStore } from "@/shared/data/store/session/session-store";
import { AppError } from "@/shared/domain/errors";
import type { SenhaSuporteResponse } from "@/shared/interfaces/http/feature-flags/senha-suporte";
import { PARAMETRO_EMPRESA } from "@/shared/presentation/routes/parametro-empresa";
import { formatarDataHora } from "@/shared/utils/datas";
import { showErrorToast, showSuccessToast } from "@/shared/utils/toast";

type SenhaAtual = {
  /** Mascarada até pedir para mostrar. */
  texto: string;
  isVisivel: boolean;
  /** false = cadastrada antes de o painel poder exibir: precisa ser salva de novo. */
  isDisponivel: boolean;
};

type SenhaSuporteViewModel = {
  titulo: string;
  subtitulo: string;
  ajuda: string;
  /** Admin (sem empresa na sessão) escolhe a empresa; gestor não vê o seletor. */
  isEscolhendoEmpresa: boolean;
  empresas: OpcaoEmpresa[];
  isCarregandoEmpresas: boolean;
  empresaSelecionada: string;
  onSelecionarEmpresa: (empresaId: string) => void;
  /** Admin ainda sem empresa escolhida: não há senha a definir. */
  isAguardandoEmpresa: boolean;
  /** Senha cadastrada, para exibir e copiar; null = empresa ainda sem senha. */
  senhaAtual: SenhaAtual | null;
  onAlternarSenhaAtual: () => void;
  onCopiarSenhaAtual: () => void;
  /** Ex.: "Definida em 30/12/26, 14:30. ..." */
  situacao: string;
  rotuloSalvar: string;
  control: Control<SenhaSuporteFormData>;
  isSubmitting: boolean;
  isSenhaVisivel: boolean;
  onAlternarSenha: () => void;
  onSubmit: () => void;
};

// Tamanho fixo: não revela quantos caracteres a senha tem.
const SENHA_MASCARADA = "••••••••••";

const toSenhaAtual = (senhaSuporte: SenhaSuporteResponse | undefined, isVisivel: boolean): SenhaAtual | null => {
  if (!senhaSuporte?.definida) return null;
  // `null` = cadastrada antes desta função.
  if (!senhaSuporte.senha) return { texto: "N/A", isVisivel: false, isDisponivel: false };
  return { texto: isVisivel ? senhaSuporte.senha : SENHA_MASCARADA, isVisivel, isDisponivel: true };
};

const toSituacao = (senhaSuporte: SenhaSuporteResponse | undefined) => {
  if (!senhaSuporte) return "Uma senha só para toda a equipe de suporte da empresa.";
  if (!senhaSuporte.definida) return "Ainda não definida. Sem ela, o suporte não altera funcionalidades pelo app.";
  return `Definida em ${formatarDataHora(senhaSuporte.atualizadoEm)}. Ao trocar, a senha anterior deixa de valer, e mudanças feitas no app que ainda não foram enviadas são recusadas.`;
};

// Senha que o suporte digita no app do motorista. Uma por empresa; a atual aparece mascarada até pedir para ver.
const useSenhaSuporteViewModel = (): SenhaSuporteViewModel => {
  // Gestor (com empresa) define a da própria; admin sem empresa escolhe qual.
  const empresaDaSessao = useSessionStore((state) => state.usuario?.empresa ?? null);
  const isEscolhendoEmpresa = empresaDaSessao === null;
  const [searchParams, setSearchParams] = useSearchParams();
  const empresaSelecionada = searchParams.get(PARAMETRO_EMPRESA) ?? "";
  const empresasAtivas = useEmpresasAtivas(isEscolhendoEmpresa);
  // Gestor: sem empresaId (o backend usa a da sessão). Admin: a escolhida.
  const empresaId = isEscolhendoEmpresa ? empresaSelecionada || undefined : undefined;
  const isAguardandoEmpresa = isEscolhendoEmpresa && !empresaSelecionada;

  const empresas = useMemo<OpcaoEmpresa[]>(
    () =>
      (empresasAtivas.data ?? []).map((empresa) => ({
        value: empresa.id,
        label: empresa.nomeFantasia ?? empresa.razaoSocial,
      })),
    [empresasAtivas.data],
  );
  const nomeDaEmpresaSelecionada = empresas.find((empresa) => empresa.value === empresaSelecionada)?.label;

  const senhaSuporte = useSenhaSuporte(empresaId, !isAguardandoEmpresa);
  const definirSenhaSuporte = useDefinirSenhaSuporte();
  const { control, handleSubmit, reset } = useForm<SenhaSuporteFormData>({
    resolver: zodResolver(senhaSuporteSchema),
    defaultValues: { senha: "" },
  });

  const [isSenhaVisivel, setIsSenhaVisivel] = useState(false);

  const [isSenhaAtualVisivel, setIsSenhaAtualVisivel] = useState(false);

  // Campo vazio e senhas escondidas de novo.
  const limparSenha = useCallback(() => {
    reset();
    setIsSenhaVisivel(false);
    setIsSenhaAtualVisivel(false);
  }, [reset]);

  // Admin trocou de empresa: a senha digitada para a anterior não pode ir para a nova.
  // biome-ignore lint/correctness/useExhaustiveDependencies: limpa só quando a empresa muda
  useEffect(() => limparSenha(), [empresaId, limparSenha]);

  const onSubmit = handleSubmit(({ senha }) =>
    definirSenhaSuporte.mutate({ senha, empresaId }, { onSuccess: limparSenha }),
  );

  const onCopiarSenhaAtual = async () => {
    const senha = senhaSuporte.data?.senha;
    if (!senha) return;
    try {
      await navigator.clipboard.writeText(senha);
      showSuccessToast("Senha copiada.");
    } catch {
      // Navegador sem permissão, ou página fora de HTTPS: mostra a senha para copiar à mão.
      setIsSenhaAtualVisivel(true);
      showErrorToast(new AppError("Não foi possível copiar. Selecione a senha e copie manualmente."));
    }
  };

  return {
    titulo: "Senha do suporte",
    subtitulo: empresaDaSessao
      ? (empresaDaSessao.nomeFantasia ?? empresaDaSessao.razaoSocial)
      : (nomeDaEmpresaSelecionada ?? "Escolha a empresa"),
    ajuda:
      "O suporte digita esta senha no app, em Perfil > Funcionalidades do app, para ligar ou desligar funcionalidades daquele motorista.",
    isEscolhendoEmpresa,
    empresas,
    isCarregandoEmpresas: empresasAtivas.isLoading,
    empresaSelecionada,
    onSelecionarEmpresa: (id) => setSearchParams(id ? { [PARAMETRO_EMPRESA]: id } : {}, { replace: true }),
    isAguardandoEmpresa,
    senhaAtual: toSenhaAtual(senhaSuporte.data, isSenhaAtualVisivel),
    onAlternarSenhaAtual: () => setIsSenhaAtualVisivel((visivel) => !visivel),
    onCopiarSenhaAtual: () => void onCopiarSenhaAtual(),
    situacao: toSituacao(senhaSuporte.data),
    rotuloSalvar: senhaSuporte.data?.definida ? "Trocar senha" : "Definir senha",
    control,
    isSubmitting: definirSenhaSuporte.isPending,
    isSenhaVisivel,
    onAlternarSenha: () => setIsSenhaVisivel((visivel) => !visivel),
    onSubmit: () => void onSubmit(),
  };
};

/**
 * EXPORTS
 */
export type { SenhaAtual, SenhaSuporteViewModel };
export { useSenhaSuporteViewModel };
