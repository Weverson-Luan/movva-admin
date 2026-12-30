/**
 * IMPORTS
 */
import type { SituacaoNotificacao } from "@/modules/notificacoes/presentation/view-model/opcoes-notificacao";

const SITUACAO_LABEL: Record<SituacaoNotificacao, string> = {
  "nao-lida": "Não lida",
  lida: "Lida",
  "ciencia-pendente": "Ciência pendente",
  "ciencia-confirmada": "Ciência confirmada",
};

/**
 * EXPORTS
 */
export { SITUACAO_LABEL };
