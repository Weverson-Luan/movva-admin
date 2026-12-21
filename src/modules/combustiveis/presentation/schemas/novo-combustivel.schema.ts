/**
 * IMPORTS
 */
import { z } from "zod";
import { gerarSlug } from "@/shared/domain/rules/gerar-slug";

// Mesmas regras do backend (CriarCombustivelEntrada). O identificador sai do nome, então o
// nome precisa ter ao menos 3 letras/números aproveitáveis, começando com letra.
const novoCombustivelSchema = z.object({
  nome: z
    .string()
    .trim()
    .min(2, "Informe o nome do combustível.")
    .max(100, "Nome muito longo.")
    .refine((nome) => gerarSlug(nome).length >= 3, "Use ao menos 3 letras no nome."),
  descricao: z.string().trim().max(255, "Descrição muito longa."),
  unidade: z.string().trim().min(1, "Informe a unidade.").max(10, "Unidade muito longa."),
});

type NovoCombustivelFormData = z.infer<typeof novoCombustivelSchema>;

/**
 * EXPORTS
 */
export type { NovoCombustivelFormData };
export { novoCombustivelSchema };
