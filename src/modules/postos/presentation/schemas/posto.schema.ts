/**
 * IMPORTS
 */
import { z } from "zod";
import { enderecoFormSchema } from "@/modules/enderecos/presentation/schemas/endereco.schema";

/** Campo opcional: vazio passa; preenchido segue a regra. */
const opcional = <T extends z.ZodType<string>>(regra: T) => z.union([z.literal(""), regra]);

const digitos = (valor: string) => valor.replace(/\D/g, "");

// Mesmas regras do backend (CriarPostoEntrada e CriarEnderecoEntrada). CNPJ e telefone aceitam
// máscara: o service manda só os dígitos. O endereço segue a seção comum dos formulários.
const postoSchema = z.object({
  nomeFantasia: z.string().trim().min(2, "Informe o nome do posto.").max(255, "Nome muito longo."),
  razaoSocial: opcional(z.string().trim().min(2, "Razão social muito curta.").max(255, "Razão social muito longa.")),
  cnpj: opcional(z.string().refine((valor) => digitos(valor).length === 14, "O CNPJ tem 14 dígitos.")),
  rede: z.string().trim().max(100, "Rede muito longa."),
  bandeira: z.string().trim().max(100, "Bandeira muito longa."),
  telefone: opcional(
    z.string().refine((valor) => [10, 11].includes(digitos(valor).length), "Informe DDD + número (10 ou 11 dígitos)."),
  ),
  email: opcional(z.email("E-mail inválido.").max(255, "E-mail muito longo.")),
  conveniado: z.boolean(),
  endereco: enderecoFormSchema,
});

type PostoFormData = z.infer<typeof postoSchema>;

/**
 * EXPORTS
 */
export type { PostoFormData };
export { postoSchema };
