/**
 * IMPORTS
 */
import { useMemo } from "react";
import { generatePath, useNavigate, useSearchParams } from "react-router";
import { useEmpresasAtivas } from "@/modules/empresas/presentation/hooks/use-empresas-ativas";
import { useNotificacoes } from "@/modules/notificacoes/presentation/hooks/use-notificacoes";
import {
  ASSUNTO_LABEL,
  type OpcaoSelecao,
  type SituacaoNotificacao,
  situacaoDaNotificacao,
  TIPO_ANEXO_LABEL,
} from "@/modules/notificacoes/presentation/view-model/opcoes-notificacao";
import { useSessionStore } from "@/shared/data/store/session/session-store";
import type { NotificacaoDaEmpresaResponse } from "@/shared/interfaces/http/notificacoes/notificacao";
import { type PaginacaoDaLista, usePaginacaoDaLista } from "@/shared/presentation/hooks/use-paginacao-da-lista";
import { PARAMETRO_EMPRESA } from "@/shared/presentation/routes/parametro-empresa";
import { ROUTES } from "@/shared/presentation/routes/routes";
import { formatarDataHora } from "@/shared/utils/datas";

/** Linha da lista (a notificação de um motorista), já pronta para exibir. */
type NotificacaoItem = {
  id: string;
  titulo: string;
  motorista: string;
  assunto: string;
  /** "Vídeo, PDF" ou "Sem anexo". */
  anexos: string;
  enviadaEm: string;
  /** Quando leu ou, nas que pedem, confirmou a ciência. */
  confirmadaEm: string;
  situacao: SituacaoNotificacao;
};

type NotificacoesViewModel = {
  titulo: string;
  subtitulo: string;
  ajuda: string;
  /** Admin (sem empresa na sessão) escolhe a empresa; gestor não vê o seletor. */
  isEscolhendoEmpresa: boolean;
  empresas: OpcaoSelecao[];
  isCarregandoEmpresas: boolean;
  empresaSelecionada: string;
  onSelecionarEmpresa: (empresaId: string) => void;
  /** Admin ainda sem empresa escolhida: nada a listar. */
  isAguardandoEmpresa: boolean;
  isLoading: boolean;
  itens: NotificacaoItem[];
  paginacao: PaginacaoDaLista;
  onNovaNotificacao: () => void;
  onAbrirNotificacao: (notificacaoId: string) => void;
};

const toNotificacaoItem = (notificacao: NotificacaoDaEmpresaResponse): NotificacaoItem => ({
  id: notificacao.id,
  titulo: notificacao.titulo,
  motorista: notificacao.nomeMotorista,
  assunto: ASSUNTO_LABEL[notificacao.tipo],
  anexos: notificacao.anexos.map(({ tipo }) => TIPO_ANEXO_LABEL[tipo]).join(", ") || "Sem anexo",
  enviadaEm: formatarDataHora(notificacao.criadoEm),
  confirmadaEm: formatarDataHora(notificacao.exigeReconhecimentoFacial ? notificacao.cienciaEm : notificacao.lidaEm),
  situacao: situacaoDaNotificacao(notificacao),
});

const useNotificacoesViewModel = (): NotificacoesViewModel => {
  const navigate = useNavigate();
  // Gestor (com empresa) vê a própria; admin sem empresa escolhe qual.
  const empresaDaSessao = useSessionStore((state) => state.usuario?.empresa ?? null);
  const isEscolhendoEmpresa = empresaDaSessao === null;
  // Na URL: a empresa continua escolhida ao voltar do envio.
  const [searchParams, setSearchParams] = useSearchParams();
  const empresaSelecionada = searchParams.get(PARAMETRO_EMPRESA) ?? "";
  const paginacao = usePaginacaoDaLista();

  const empresasAtivas = useEmpresasAtivas(isEscolhendoEmpresa);
  const empresaId = isEscolhendoEmpresa ? empresaSelecionada || undefined : undefined;
  // Vai na URL das outras páginas para a lista voltar na mesma empresa.
  const buscaDaEmpresa = empresaId ? new URLSearchParams({ [PARAMETRO_EMPRESA]: empresaId }).toString() : "";
  const isAguardandoEmpresa = isEscolhendoEmpresa && !empresaSelecionada;

  const { data, isLoading, isPlaceholderData } = useNotificacoes(
    { pagina: paginacao.pagina, limite: paginacao.limite, empresaId },
    !isAguardandoEmpresa,
  );

  const empresas = useMemo<OpcaoSelecao[]>(
    () =>
      (empresasAtivas.data ?? []).map((empresa) => ({
        value: empresa.id,
        label: empresa.nomeFantasia ?? empresa.razaoSocial,
      })),
    [empresasAtivas.data],
  );
  const itens = useMemo(() => (data?.itens ?? []).map(toNotificacaoItem), [data]);
  const nomeDaEmpresaSelecionada = empresas.find((empresa) => empresa.value === empresaSelecionada)?.label;

  return {
    titulo: "Notificações",
    subtitulo: empresaDaSessao
      ? (empresaDaSessao.nomeFantasia ?? empresaDaSessao.razaoSocial)
      : (nomeDaEmpresaSelecionada ?? "Escolha a empresa"),
    ajuda: "O que foi enviado aos motoristas, uma linha por motorista, com quem já leu ou confirmou a ciência.",
    isEscolhendoEmpresa,
    empresas,
    isCarregandoEmpresas: empresasAtivas.isLoading,
    empresaSelecionada,
    onSelecionarEmpresa: (id) => {
      setSearchParams(id ? { [PARAMETRO_EMPRESA]: id } : {}, { replace: true });
      paginacao.onIrParaPagina(1);
    },
    isAguardandoEmpresa,
    isLoading: !isAguardandoEmpresa && isLoading,
    itens,
    paginacao: {
      ...paginacao,
      total: data?.total ?? 0,
      totalPaginas: data?.totalPaginas ?? 0,
      nomeDosItens: "notificações",
      isTrocandoPagina: isPlaceholderData,
    },
    onNovaNotificacao: () => navigate({ pathname: ROUTES.novaNotificacao, search: buscaDaEmpresa }),
    onAbrirNotificacao: (id) =>
      navigate({ pathname: generatePath(ROUTES.detalheNotificacao, { id }), search: buscaDaEmpresa }),
  };
};

/**
 * EXPORTS
 */
export type { NotificacaoItem, NotificacoesViewModel };
export { useNotificacoesViewModel };
