/**
 * IMPORTS
 */
import type { AndamentoViagem } from "@/modules/viagens/presentation/view-model/opcoes-viagem";

const ANDAMENTO_LABEL: Record<AndamentoViagem, string> = {
  "em-andamento": "Em andamento",
  encerrada: "Encerrada",
  pendente: "Pendente",
  entregue: "Entregue",
};

/**
 * EXPORTS
 */
export { ANDAMENTO_LABEL };
