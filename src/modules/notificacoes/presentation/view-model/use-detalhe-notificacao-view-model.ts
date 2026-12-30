/**
 * IMPORTS
 */
import { useNavigate, useParams, useSearchParams } from "react-router";
import { useNotificacao } from "@/modules/notificacoes/presentation/hooks/use-notificacao";
import {
  ASSUNTO_LABEL,
  formatarTamanho,
  formatarTempoDeMidia,
  type SituacaoNotificacao,
  situacaoDaNotificacao,
  TIPO_ANEXO_LABEL,
} from "@/modules/notificacoes/presentation/view-model/opcoes-notificacao";
import {
  type ReenvioViewModel,
  useReenvioViewModel,
} from "@/modules/notificacoes/presentation/view-model/use-reenvio-view-model";
import type {
  NotificacaoAnexoResponse,
  NotificacaoDaEmpresaResponse,
  NotificacaoDetalhadaResponse,
  TipoAnexoNotificacao,
} from "@/shared/interfaces/http/notificacoes/notificacao";
import { ROUTES } from "@/shared/presentation/routes/routes";
import { formatarDataHora } from "@/shared/utils/datas";

/** Anexo já enviado, pronto para ver ou ouvir. */
type AnexoEnviadoItem = {
  id: string;
  tipo: TipoAnexoNotificacao;
  nome: string;
  /** "Vídeo · 1:35 · 2,3 MB". */
  detalhe: string;
  href: string;
};

/** Foto do reconhecimento facial feito na ciência. */
type FotoDaCienciaItem = {
  href: string;
  /** Título do modal e texto alternativo da foto. */
  descricao: string;
  /** "Foto tirada pelo motorista ao confirmar a ciência, em 10/12/2026 08:15." */
  legenda: string;
};

type DetalheNotificacaoViewModel = {
  titulo: string;
  subtitulo: string;
  isLoading: boolean;
  isNaoEncontrada: boolean;
  notificacao: {
    titulo: string;
    mensagem: string;
    situacao: SituacaoNotificacao;
    campos: { rotulo: string; valor: string }[];
    anexos: AnexoEnviadoItem[];
    /** null = ciência não exigida ou ainda pendente. */
    fotoDaCiencia: FotoDaCienciaItem | null;
  } | null;
  reenvio: ReenvioViewModel;
  onVoltar: () => void;
};

const toAnexoEnviadoItem = (anexo: NotificacaoAnexoResponse): AnexoEnviadoItem => ({
  id: anexo.id,
  tipo: anexo.tipo,
  nome: anexo.nome,
  detalhe: [
    TIPO_ANEXO_LABEL[anexo.tipo],
    anexo.duracaoEmSegundos === null ? null : formatarTempoDeMidia(anexo.duracaoEmSegundos),
    anexo.tamanhoEmBytes === null ? null : formatarTamanho(anexo.tamanhoEmBytes),
  ]
    .filter(Boolean)
    .join(" · "),
  href: anexo.url,
});

const descreverCiencia = ({ exigeReconhecimentoFacial, cienciaEm }: NotificacaoDaEmpresaResponse) => {
  if (!exigeReconhecimentoFacial) return "Não exigida";
  return cienciaEm ? formatarDataHora(cienciaEm) : "Pendente";
};

const toFotoDaCiencia = (notificacao: NotificacaoDetalhadaResponse): FotoDaCienciaItem | null => {
  if (!notificacao.fotoCienciaUrl) return null;
  return {
    href: notificacao.fotoCienciaUrl,
    descricao: `Foto da ciência de ${notificacao.nomeMotorista}`,
    legenda: `Foto tirada pelo motorista ao confirmar a ciência, em ${formatarDataHora(notificacao.cienciaEm)}.`,
  };
};

const toCampos = (notificacao: NotificacaoDaEmpresaResponse) => [
  { rotulo: "Motorista", valor: notificacao.nomeMotorista },
  { rotulo: "Assunto", valor: ASSUNTO_LABEL[notificacao.tipo] },
  { rotulo: "Enviada em", valor: formatarDataHora(notificacao.criadoEm) },
  { rotulo: "Lida em", valor: formatarDataHora(notificacao.lidaEm) },
  { rotulo: "Ciência com o rosto", valor: descreverCiencia(notificacao) },
];

const useDetalheNotificacaoViewModel = (): DetalheNotificacaoViewModel => {
  const navigate = useNavigate();
  const { id: notificacaoId = "" } = useParams<{ id: string }>();
  // A empresa que o admin escolheu na lista vem na URL e volta com ele.
  const [searchParams] = useSearchParams();
  const { data: notificacao, isLoading, isError } = useNotificacao(notificacaoId);
  const reenvio = useReenvioViewModel(notificacaoId, notificacao?.titulo ?? null);

  return {
    titulo: "Detalhe da notificação",
    subtitulo: "O que o motorista recebeu no app.",
    isLoading,
    isNaoEncontrada: isError && !notificacao,
    notificacao: notificacao
      ? {
          titulo: notificacao.titulo,
          mensagem: notificacao.mensagem,
          situacao: situacaoDaNotificacao(notificacao),
          campos: toCampos(notificacao),
          anexos: notificacao.anexos.map(toAnexoEnviadoItem),
          fotoDaCiencia: toFotoDaCiencia(notificacao),
        }
      : null,
    reenvio,
    onVoltar: () => navigate({ pathname: ROUTES.notificacoes, search: searchParams.toString() }),
  };
};

/**
 * EXPORTS
 */
export type { AnexoEnviadoItem, DetalheNotificacaoViewModel, FotoDaCienciaItem };
export { useDetalheNotificacaoViewModel };
