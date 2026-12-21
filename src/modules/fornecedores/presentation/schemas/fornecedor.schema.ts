/**
 * IMPORTS
 */
import { z } from "zod";
import { enderecoFormSchema } from "@/modules/enderecos/presentation/schemas/endereco.schema";

/** Campo opcional: vazio passa; preenchido segue a regra. */
const opcional = <T extends z.ZodType<string>>(regra: T) => z.union([z.literal(""), regra]);

const digitos = (valor: string) => valor.replace(/\D/g, "");

// Mesmas regras do backend (CriarFornecedorEntrada e CriarEnderecoEntrada): precisa de nome
// fantasia ou razão social. CNPJ e telefone aceitam máscara: o service manda só os dígitos.
// `empresaId` só é exigido do admin na criação, no view-model.
const fornecedorSchema = z
  .object({
    tipo: z.union([z.literal(""), z.enum(["oficina", "autopecas", "borracharia", "concessionaria"])]),
    nomeFantasia: opcional(z.string().trim().min(2, "Nome fantasia muito curto.").max(255, "Nome muito longo.")),
    razaoSocial: opcional(z.string().trim().min(2, "Razão social muito curta.").max(255, "Razão social muito longa.")),
    cnpj: opcional(z.string().refine((valor) => digitos(valor).length === 14, "O CNPJ tem 14 dígitos.")),
    telefone: opcional(
      z
        .string()
        .refine((valor) => [10, 11].includes(digitos(valor).length), "Informe DDD + número (10 ou 11 dígitos)."),
    ),
    email: opcional(z.email("E-mail inválido.").max(255, "E-mail muito longo.")),
    empresaId: z.string(),
    endereco: enderecoFormSchema,
  })
  .refine((fornecedor) => fornecedor.nomeFantasia.trim() !== "" || fornecedor.razaoSocial.trim() !== "", {
    path: ["nomeFantasia"],
    message: "Informe o nome fantasia ou a razão social.",
  });

type FornecedorFormData = z.infer<typeof fornecedorSchema>;

/**
 * EXPORTS
 */
export type { FornecedorFormData };
export { fornecedorSchema };
