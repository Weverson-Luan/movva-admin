/**
 * IMPORTS
 */
import { z } from "zod";

// Mesmas regras do backend (CriarFormaPagamentoEntrada). `empresaId` só é exigido do admin, no
// view-model (o gestor usa a própria empresa).
const novaFormaPagamentoSchema = z.object({
  nome: z.string().trim().min(2, "Informe o nome da forma de pagamento.").max(80, "O nome pode ter até 80 caracteres."),
  empresaId: z.string(),
});

type NovaFormaPagamentoFormData = z.infer<typeof novaFormaPagamentoSchema>;

/**
 * EXPORTS
 */
export type { NovaFormaPagamentoFormData };
export { novaFormaPagamentoSchema };
