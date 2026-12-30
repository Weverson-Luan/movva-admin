/**
 * IMPORTS
 */
import { z } from "zod";

const nomeSchema = z
  .string()
  .trim()
  .min(2, "Informe o nome da funcionalidade.")
  .max(80, "O nome pode ter até 80 caracteres.");
const descricaoSchema = z.string().trim().max(255, "A descrição pode ter até 255 caracteres.");

// Mesmas regras do backend (CriarFeatureFlagDaEmpresaEntrada). `empresaId` só é exigido do admin, no
// view-model (o gestor usa a própria empresa).
const novaFeatureFlagSchema = z.object({
  nome: nomeSchema,
  chave: z
    .string()
    .trim()
    .min(3, "Informe a chave, com pelo menos 3 caracteres.")
    .max(100, "A chave pode ter até 100 caracteres."),
  descricao: descricaoSchema,
  empresaId: z.string(),
  /** Usuários dos motoristas que já recebem a funcionalidade. */
  usuarioIds: z.array(z.string()),
});

// Edição (EditarFeatureFlagDaEmpresaEntrada): a chave e a empresa não mudam.
const editarFeatureFlagSchema = z.object({ nome: nomeSchema, descricao: descricaoSchema });

type EditarFeatureFlagFormData = z.infer<typeof editarFeatureFlagSchema>;
type NovaFeatureFlagFormData = z.infer<typeof novaFeatureFlagSchema>;

/**
 * EXPORTS
 */
export type { EditarFeatureFlagFormData, NovaFeatureFlagFormData };
export { editarFeatureFlagSchema, novaFeatureFlagSchema };
