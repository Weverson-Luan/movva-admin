/**
 * IMPORTS
 */
import { z } from "zod";

// Mesmos limites do backend (EntrarEntrada): usuário até 50, senha até 128.
const loginSchema = z.object({
  usuario: z.string().trim().min(1, "Informe o usuário.").max(50, "Usuário muito longo."),
  senha: z.string().min(1, "Informe a senha.").max(128, "Senha muito longa."),
});

type LoginFormData = z.infer<typeof loginSchema>;

/**
 * EXPORTS
 */
export type { LoginFormData };
export { loginSchema };
