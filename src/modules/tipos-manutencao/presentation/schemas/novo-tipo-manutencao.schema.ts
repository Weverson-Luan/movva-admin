/**
 * IMPORTS
 */
import { z } from "zod";

// Mesmas regras do backend (CriarTipoManutencaoEntrada). `empresaId` só é exigido do admin, no
// view-model (o gestor usa a própria empresa).
const novoTipoManutencaoSchema = z.object({
  nome: z
    .string()
    .trim()
    .min(2, "Informe o nome do tipo de manutenção.")
    .max(100, "O nome pode ter até 100 caracteres."),
  categoria: z.enum(["preventiva", "corretiva", "preditiva"], { message: "Selecione a categoria." }),
  descricao: z.string().trim().max(255, "A descrição pode ter até 255 caracteres."),
  empresaId: z.string(),
});

type NovoTipoManutencaoFormData = z.infer<typeof novoTipoManutencaoSchema>;

/**
 * EXPORTS
 */
export type { NovoTipoManutencaoFormData };
export { novoTipoManutencaoSchema };
