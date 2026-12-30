/**
 * IMPORTS
 */
import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo, useState } from "react";
import { type Control, useForm, useWatch } from "react-hook-form";
import { useNavigate, useSearchParams } from "react-router";
import { useEmpresasAtivas } from "@/modules/empresas/presentation/hooks/use-empresas-ativas";
import { useMotoristasAtivos } from "@/modules/motoristas/presentation/hooks/use-motoristas-ativos";
import { MAXIMO_DE_ANEXOS, TAMANHO_MAXIMO_EM_MB } from "@/modules/notificacoes/domain/rules/conferir-anexos";
import { useEnviarNotificacao } from "@/modules/notificacoes/presentation/hooks/use-enviar-notificacao";
import {
  type NovaNotificacaoFormData,
  novaNotificacaoSchema,
  TAMANHO_MAXIMO_DA_MENSAGEM,
  TAMANHO_MAXIMO_DO_TITULO,
} from "@/modules/notificacoes/presentation/schemas/nova-notificacao.schema";
import {
  ASSUNTOS,
  DESTINATARIOS,
  type OpcaoSelecao,
} from "@/modules/notificacoes/presentation/view-model/opcoes-notificacao";
import {
  type AnexosViewModel,
  useAnexosViewModel,
} from "@/modules/notificacoes/presentation/view-model/use-anexos-view-model";
import { useSessionStore } from "@/shared/data/store/session/session-store";
import { filtrarMotoristas } from "@/shared/domain/rules/filtrar-motoristas";
import type { PaginacaoDaLista } from "@/shared/presentation/hooks/use-paginacao-da-lista";
import { usePaginacaoLocal } from "@/shared/presentation/hooks/use-paginacao-local";
import { PARAMETRO_EMPRESA } from "@/shared/presentation/routes/parametro-empresa";
import { ROUTES } from "@/shared/presentation/routes/routes";
import { SEM_VALOR } from "@/shared/utils/datas";
import { showSuccessToast } from "@/shared/utils/toast";

/** Linha da escolha de motoristas, já pronta para exibir. */
type DestinatarioItem = {
  motoristaId: string;
  nome: string;
  matricula: string;
  isEscolhido: boolean;
};

type NovaNotificacaoViewModel = {
  titulo: string;
  subtitulo: string;
  control: Control<NovaNotificacaoFormData>;
  assuntos: OpcaoSelecao[];
  destinatarios: OpcaoSelecao[];
  tamanhoMaximoDoTitulo: number;
  tamanhoMaximoDaMensagem: number;
  /** Admin (sem empresa na sessão) escolhe a empresa; gestor não vê o campo. */
  isEscolhendoEmpresa: boolean;
  empresas: OpcaoSelecao[];
  isCarregandoEmpresas: boolean;
  anexos: AnexosViewModel;
  ajudaAnexos: string;
  /** Ex.: "2 de 10 motoristas vão receber." */
  resumoDestinatarios: string;
  /** A lista só aparece quando não é para todos. */
  isEscolhendoMotoristas: boolean;
  isCarregandoMotoristas: boolean;
  busca: string;
  onBuscar: (busca: string) => void;
  /** Só os da página atual. */
  motoristas: DestinatarioItem[];
  textoVazio: string;
  paginacao: PaginacaoDaLista;
  onAlternarMotorista: (motoristaId: string, isEscolhido: boolean) => void;
  /** Tentou enviar sem ninguém para receber. */
  erroDestinatarios: string | null;
  /** Conferência final: a notificação enviada não pode ser desfeita. */
  confirmacao: { aberta: boolean; descricao: string; onConfirmar: () => void; onCancelar: () => void };
  isEnviando: boolean;
  onCancelar: () => void;
  onSubmit: () => void;
};

const contarMotoristas = (total: number) => `${total} motorista${total === 1 ? "" : "s"}`;

const toTextoVazio = (empresaId: string, busca: string) => {
  if (!empresaId) return "Escolha a empresa para ver os motoristas.";
  return busca.trim() ? "Nenhum motorista encontrado." : "Nenhum motorista ativo nesta empresa.";
};

const useNovaNotificacaoViewModel = (): NovaNotificacaoViewModel => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [busca, setBusca] = useState("");
  const [isAvisandoDestinatarios, setIsAvisandoDestinatarios] = useState(false);
  const [dadosParaConfirmar, setDadosParaConfirmar] = useState<NovaNotificacaoFormData | null>(null);
  const enviarNotificacao = useEnviarNotificacao();
  const { campo: anexos, anexosParaEnviar } = useAnexosViewModel();

  // Gestor envia na própria empresa; admin escolhe (vem preenchida com a da lista, se houver).
  const empresaDaSessao = useSessionStore((state) => state.usuario?.empresa ?? null);
  const isEscolhendoEmpresa = empresaDaSessao === null;
  const empresasAtivas = useEmpresasAtivas(isEscolhendoEmpresa);

  const { control, handleSubmit, setError, setValue } = useForm<NovaNotificacaoFormData>({
    resolver: zodResolver(novaNotificacaoSchema),
    defaultValues: {
      empresaId: empresaDaSessao?.id ?? searchParams.get(PARAMETRO_EMPRESA) ?? "",
      tipo: "aviso",
      titulo: "",
      mensagem: "",
      exigeReconhecimentoFacial: false,
      destinatarios: "todos",
      motoristaIds: [],
    },
  });
  const [empresaId, destinatarios, motoristaIds] = useWatch({
    control,
    name: ["empresaId", "destinatarios", "motoristaIds"],
  });
  const motoristasAtivos = useMotoristasAtivos(empresaId);
  const paraTodos = destinatarios === "todos";

  const empresas = useMemo<OpcaoSelecao[]>(
    () =>
      (empresasAtivas.data ?? []).map((empresa) => ({
        value: empresa.id,
        label: empresa.nomeFantasia ?? empresa.razaoSocial,
      })),
    [empresasAtivas.data],
  );

  // Só vale quem é da empresa atual: trocar a empresa descarta os escolhidos da anterior.
  const escolhidos = useMemo(() => {
    const daEmpresa = new Set((motoristasAtivos.data ?? []).map(({ id }) => id));
    return motoristaIds.filter((id) => daEmpresa.has(id));
  }, [motoristasAtivos.data, motoristaIds]);

  const encontrados = useMemo<DestinatarioItem[]>(
    () =>
      filtrarMotoristas(motoristasAtivos.data ?? [], busca).map(({ id, nome, matricula }) => ({
        motoristaId: id,
        nome,
        matricula: matricula ?? SEM_VALOR,
        isEscolhido: escolhidos.includes(id),
      })),
    [motoristasAtivos.data, busca, escolhidos],
  );
  const { itens, paginacao } = usePaginacaoLocal(encontrados, "motoristas");

  const totalDaEmpresa = motoristasAtivos.data?.length ?? 0;
  const totalQueRecebe = paraTodos ? totalDaEmpresa : escolhidos.length;

  const montarResumo = () => {
    if (!empresaId) return "Escolha a empresa para ver quem recebe.";
    if (motoristasAtivos.isLoading) return "Carregando motoristas…";
    return `${totalQueRecebe} de ${contarMotoristas(totalDaEmpresa)} ${totalQueRecebe === 1 ? "vai" : "vão"} receber.`;
  };

  // Admin volta para a lista já na empresa em que enviou.
  const voltarParaLista = () =>
    navigate({
      pathname: ROUTES.notificacoes,
      search:
        isEscolhendoEmpresa && empresaId ? new URLSearchParams({ [PARAMETRO_EMPRESA]: empresaId }).toString() : "",
    });

  const onSubmit = handleSubmit((dados) => {
    if (isEscolhendoEmpresa && !dados.empresaId) {
      setError("empresaId", { message: "Selecione a empresa." });
      return;
    }
    if (motoristasAtivos.isSuccess && totalQueRecebe === 0) {
      setIsAvisandoDestinatarios(true);
      return;
    }
    if (!motoristasAtivos.isSuccess || anexos.isLendo) return;
    setDadosParaConfirmar(dados);
  });

  const enviar = ({ destinatarios: _destinatarios, empresaId: empresaEscolhida, ...dados }: NovaNotificacaoFormData) =>
    enviarNotificacao.mutate(
      {
        ...dados,
        empresaId: isEscolhendoEmpresa ? empresaEscolhida : undefined,
        paraTodos,
        motoristaIds: escolhidos,
        anexos: anexosParaEnviar,
      },
      {
        onSuccess: ({ totalMotoristas }) => {
          showSuccessToast(`Notificação enviada para ${contarMotoristas(totalMotoristas)}.`);
          voltarParaLista();
        },
        // O formulário continua preenchido para corrigir e tentar de novo.
        onError: () => setDadosParaConfirmar(null),
      },
    );

  return {
    titulo: "Nova notificação",
    subtitulo: "O motorista recebe quando o app sincronizar.",
    control,
    assuntos: ASSUNTOS,
    destinatarios: DESTINATARIOS,
    tamanhoMaximoDoTitulo: TAMANHO_MAXIMO_DO_TITULO,
    tamanhoMaximoDaMensagem: TAMANHO_MAXIMO_DA_MENSAGEM,
    isEscolhendoEmpresa,
    empresas,
    isCarregandoEmpresas: empresasAtivas.isLoading,
    anexos,
    ajudaAnexos: `Foto (JPG, PNG), vídeo (MP4, MOV), áudio (MP3, M4A, WAV) ou PDF. Até ${MAXIMO_DE_ANEXOS} arquivos de ${TAMANHO_MAXIMO_EM_MB} MB, na ordem em que o motorista vai ver.`,
    resumoDestinatarios: montarResumo(),
    isEscolhendoMotoristas: !paraTodos,
    isCarregandoMotoristas: motoristasAtivos.isLoading,
    busca,
    onBuscar: (novaBusca) => {
      setBusca(novaBusca);
      paginacao.onIrParaPagina(1);
    },
    motoristas: itens,
    textoVazio: toTextoVazio(empresaId, busca),
    paginacao,
    onAlternarMotorista: (motoristaId, isEscolhido) =>
      setValue(
        "motoristaIds",
        isEscolhido ? [...escolhidos, motoristaId] : escolhidos.filter((id) => id !== motoristaId),
      ),
    erroDestinatarios:
      isAvisandoDestinatarios && motoristasAtivos.isSuccess && totalQueRecebe === 0
        ? paraTodos
          ? "Esta empresa não tem motoristas ativos."
          : "Escolha pelo menos um motorista."
        : null,
    confirmacao: {
      aberta: dadosParaConfirmar !== null,
      descricao: `"${dadosParaConfirmar?.titulo ?? ""}" vai para ${contarMotoristas(totalQueRecebe)}. Depois de enviada, não dá para editar nem apagar.`,
      onConfirmar: () => {
        if (dadosParaConfirmar) enviar(dadosParaConfirmar);
      },
      onCancelar: () => setDadosParaConfirmar(null),
    },
    isEnviando: enviarNotificacao.isPending,
    onCancelar: voltarParaLista,
    onSubmit: () => void onSubmit(),
  };
};

/**
 * EXPORTS
 */
export type { DestinatarioItem, NovaNotificacaoViewModel };
export { useNovaNotificacaoViewModel };
