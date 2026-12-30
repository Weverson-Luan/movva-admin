/**
 * IMPORTS
 */
import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo, useState } from "react";
import { type Control, useForm, useWatch } from "react-hook-form";
import { useNavigate, useSearchParams } from "react-router";
import { useEmpresasAtivas } from "@/modules/empresas/presentation/hooks/use-empresas-ativas";
import { formatarChave } from "@/modules/feature-flags/domain/rules/formatar-chave";
import { nomeDaFeatureFlag } from "@/modules/feature-flags/domain/rules/nome-da-feature-flag";
import { useCriarFeatureFlagDaEmpresa } from "@/modules/feature-flags/presentation/hooks/use-criar-feature-flag-da-empresa";
import {
  type NovaFeatureFlagFormData,
  novaFeatureFlagSchema,
} from "@/modules/feature-flags/presentation/schemas/feature-flag.schema";
import type { OpcaoEmpresa } from "@/modules/feature-flags/presentation/view-model/use-feature-flags-view-model";
import { useMotoristasAtivos } from "@/modules/motoristas/presentation/hooks/use-motoristas-ativos";
import { useSessionStore } from "@/shared/data/store/session/session-store";
import { filtrarMotoristas } from "@/shared/domain/rules/filtrar-motoristas";
import type { PaginacaoDaLista } from "@/shared/presentation/hooks/use-paginacao-da-lista";
import { usePaginacaoLocal } from "@/shared/presentation/hooks/use-paginacao-local";
import { PARAMETRO_EMPRESA } from "@/shared/presentation/routes/parametro-empresa";
import { ROUTES } from "@/shared/presentation/routes/routes";
import { SEM_VALOR } from "@/shared/utils/datas";
import { showSuccessToast } from "@/shared/utils/toast";

/** Linha da escolha de motoristas, já pronta para exibir. */
type MotoristaSelecionavelItem = {
  usuarioId: string;
  nome: string;
  matricula: string;
  isEscolhido: boolean;
  /** Está sendo salvo agora (só na edição: na criação, tudo vai junto no fim). */
  isAlterando?: boolean;
};

type NovaFeatureFlagViewModel = {
  titulo: string;
  subtitulo: string;
  aviso: string;
  control: Control<NovaFeatureFlagFormData>;
  /** Deixa a chave no formato aceito enquanto a pessoa digita. */
  formatarChave: (texto: string) => string;
  /** Admin (sem empresa na sessão) escolhe a empresa dona; gestor não vê o campo. */
  isEscolhendoEmpresa: boolean;
  empresas: OpcaoEmpresa[];
  isCarregandoEmpresas: boolean;
  /** Ex.: "2 de 10 motoristas vão receber." */
  resumoMotoristas: string;
  isCarregandoMotoristas: boolean;
  busca: string;
  onBuscar: (busca: string) => void;
  /** Só os da página atual. */
  motoristas: MotoristaSelecionavelItem[];
  textoVazio: string;
  paginacao: PaginacaoDaLista;
  onAlternarMotorista: (usuarioId: string, isEscolhido: boolean) => void;
  isSubmitting: boolean;
  onCancelar: () => void;
  onSubmit: () => void;
};

const toTextoVazio = (empresaId: string, busca: string) => {
  if (!empresaId) return "Escolha a empresa para ver os motoristas.";
  return busca.trim() ? "Nenhum motorista encontrado." : "Nenhum motorista ativo nesta empresa.";
};

const useNovaFeatureFlagViewModel = (): NovaFeatureFlagViewModel => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [busca, setBusca] = useState("");
  const criarFeatureFlag = useCriarFeatureFlagDaEmpresa();

  // Gestor cria na própria empresa; admin escolhe (vem preenchida com a da lista, se houver).
  const empresaDaSessao = useSessionStore((state) => state.usuario?.empresa ?? null);
  const isEscolhendoEmpresa = empresaDaSessao === null;
  const empresasAtivas = useEmpresasAtivas(isEscolhendoEmpresa);

  const { control, handleSubmit, setError, setValue } = useForm<NovaFeatureFlagFormData>({
    resolver: zodResolver(novaFeatureFlagSchema),
    defaultValues: {
      nome: "",
      chave: "",
      descricao: "",
      empresaId: empresaDaSessao?.id ?? searchParams.get(PARAMETRO_EMPRESA) ?? "",
      usuarioIds: [],
    },
  });
  const [empresaId, usuarioIds] = useWatch({ control, name: ["empresaId", "usuarioIds"] });
  const motoristasAtivos = useMotoristasAtivos(empresaId);

  const empresas = useMemo<OpcaoEmpresa[]>(
    () =>
      (empresasAtivas.data ?? []).map((empresa) => ({
        value: empresa.id,
        label: empresa.nomeFantasia ?? empresa.razaoSocial,
      })),
    [empresasAtivas.data],
  );

  // Só vale quem é da empresa atual: trocar a empresa descarta os escolhidos da anterior.
  const escolhidos = useMemo(() => {
    const daEmpresa = new Set((motoristasAtivos.data ?? []).map((motorista) => motorista.usuarioId));
    return usuarioIds.filter((usuarioId) => daEmpresa.has(usuarioId));
  }, [motoristasAtivos.data, usuarioIds]);

  const encontrados = useMemo<MotoristaSelecionavelItem[]>(
    () =>
      filtrarMotoristas(motoristasAtivos.data ?? [], busca).map(({ usuarioId, nome, matricula }) => ({
        usuarioId,
        nome,
        matricula: matricula ?? SEM_VALOR,
        isEscolhido: escolhidos.includes(usuarioId),
      })),
    [motoristasAtivos.data, busca, escolhidos],
  );
  const { itens, paginacao } = usePaginacaoLocal(encontrados, "motoristas");

  // Admin volta para a lista já na empresa em que criou.
  const voltarParaLista = () =>
    navigate({
      pathname: ROUTES.funcionalidades,
      search:
        isEscolhendoEmpresa && empresaId ? new URLSearchParams({ [PARAMETRO_EMPRESA]: empresaId }).toString() : "",
    });

  const onSubmit = handleSubmit((dados) => {
    if (isEscolhendoEmpresa && !dados.empresaId) {
      setError("empresaId", { message: "Selecione a empresa." });
      return;
    }

    criarFeatureFlag.mutate(
      {
        nome: dados.nome,
        chave: dados.chave,
        descricao: dados.descricao,
        usuarioIds: escolhidos,
        empresaId: isEscolhendoEmpresa ? dados.empresaId : undefined,
      },
      {
        onSuccess: (featureFlag) => {
          showSuccessToast(`${nomeDaFeatureFlag(featureFlag)} criada.`);
          voltarParaLista();
        },
      },
    );
  });

  return {
    titulo: "Nova funcionalidade",
    subtitulo: empresaDaSessao
      ? (empresaDaSessao.nomeFantasia ?? empresaDaSessao.razaoSocial)
      : "Disponível só para a empresa escolhida.",
    aviso:
      "Só esta empresa vê a funcionalidade. Ela controla quem recebe; o app só muda quando a funcionalidade com esta chave estiver pronta nele.",
    control,
    formatarChave,
    isEscolhendoEmpresa,
    empresas,
    isCarregandoEmpresas: empresasAtivas.isLoading,
    resumoMotoristas: `${escolhidos.length} de ${motoristasAtivos.data?.length ?? 0} motoristas vão receber. Os demais ficam sem, e você pode mudar depois.`,
    isCarregandoMotoristas: motoristasAtivos.isLoading,
    busca,
    onBuscar: (novaBusca) => {
      setBusca(novaBusca);
      paginacao.onIrParaPagina(1);
    },
    motoristas: itens,
    textoVazio: toTextoVazio(empresaId, busca),
    paginacao,
    onAlternarMotorista: (usuarioId, isEscolhido) =>
      setValue("usuarioIds", isEscolhido ? [...escolhidos, usuarioId] : escolhidos.filter((id) => id !== usuarioId)),
    isSubmitting: criarFeatureFlag.isPending,
    onCancelar: voltarParaLista,
    onSubmit: () => void onSubmit(),
  };
};

/**
 * EXPORTS
 */
export type { MotoristaSelecionavelItem, NovaFeatureFlagViewModel };
export { useNovaFeatureFlagViewModel };
