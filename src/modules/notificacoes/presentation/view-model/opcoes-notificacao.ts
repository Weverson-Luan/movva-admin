/**
 * IMPORTS
 */
import type {
  NotificacaoDaEmpresaResponse,
  TipoAnexoNotificacao,
  TipoNotificacao,
} from "@/shared/interfaces/http/notificacoes/notificacao";

type OpcaoSelecao = { value: string; label: string };

/** O que o motorista já fez com a notificação; o selo dá o texto e a cor. */
type SituacaoNotificacao = "nao-lida" | "lida" | "ciencia-pendente" | "ciencia-confirmada";

// Mesmos nomes que o motorista vê no app.
const ASSUNTO_LABEL: Record<TipoNotificacao, string> = {
  aviso: "Aviso",
  jornada: "Jornada",
  viagem: "Viagem",
  documento: "Documento",
};

const TIPO_ANEXO_LABEL: Record<TipoAnexoNotificacao, string> = {
  imagem: "Foto",
  video: "Vídeo",
  audio: "Áudio",
  pdf: "PDF",
};

const ASSUNTOS: OpcaoSelecao[] = Object.entries(ASSUNTO_LABEL).map(([value, label]) => ({ value, label }));

const DESTINATARIOS: OpcaoSelecao[] = [
  { value: "todos", label: "Todos os motoristas ativos" },
  { value: "escolhidos", label: "Escolher motoristas" },
];

/** Nas que pedem o rosto, o que conta é a ciência; nas outras, a leitura. */
const situacaoDaNotificacao = ({
  exigeReconhecimentoFacial,
  cienciaConfirmada,
  lida,
}: Pick<
  NotificacaoDaEmpresaResponse,
  "exigeReconhecimentoFacial" | "cienciaConfirmada" | "lida"
>): SituacaoNotificacao => {
  if (exigeReconhecimentoFacial) return cienciaConfirmada ? "ciencia-confirmada" : "ciencia-pendente";
  return lida ? "lida" : "nao-lida";
};

/** 1 → "1 motorista"; 3 → "3 motoristas". */
const contarMotoristas = (total: number) => `${total} motorista${total === 1 ? "" : "s"}`;

const megabytes = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 });
const BYTES_POR_KB = 1024;
const BYTES_POR_MB = BYTES_POR_KB * 1024;
const SEGUNDOS_POR_MINUTO = 60;

/** "2,3 MB", "120 KB", como no app. */
const formatarTamanho = (bytes: number) =>
  bytes >= BYTES_POR_MB
    ? `${megabytes.format(bytes / BYTES_POR_MB)} MB`
    : `${Math.max(1, Math.round(bytes / BYTES_POR_KB))} KB`;

/** 95 → "1:35", como no app. */
const formatarTempoDeMidia = (segundos: number) =>
  `${Math.floor(segundos / SEGUNDOS_POR_MINUTO)}:${String(segundos % SEGUNDOS_POR_MINUTO).padStart(2, "0")}`;

/**
 * EXPORTS
 */
export type { OpcaoSelecao, SituacaoNotificacao };
export {
  ASSUNTO_LABEL,
  ASSUNTOS,
  contarMotoristas,
  DESTINATARIOS,
  formatarTamanho,
  formatarTempoDeMidia,
  situacaoDaNotificacao,
  TIPO_ANEXO_LABEL,
};
