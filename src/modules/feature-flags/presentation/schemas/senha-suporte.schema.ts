/**
 * IMPORTS
 */
import { z } from "zod";

// Mesma regra do backend (DefinirSenhaSuporteEntrada).
const senhaSuporteSchema = z.object({
  senha: z
    .string()
    .min(8, "A senha precisa ter pelo menos 8 caracteres.")
    .max(128, "A senha pode ter até 128 caracteres."),
});

type SenhaSuporteFormData = z.infer<typeof senhaSuporteSchema>;

/**
 * EXPORTS
 */
export type { SenhaSuporteFormData };
export { senhaSuporteSchema };
