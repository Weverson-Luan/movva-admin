/**
 * IMPORTS
 */
import { z } from "zod";

/** Campo opcional: vazio passa; preenchido segue a regra. */
const opcional = <T extends z.ZodType<string>>(regra: T) => z.union([z.literal(""), regra]);

const digitos = (valor: string) => valor.replace(/\D/g, "");

/** Campos obrigatórios do endereço quando a seção é preenchida (complemento é opcional). */
const CAMPOS_DO_ENDERECO = ["cep", "rua", "numero", "bairro", "cidade", "uf"] as const;

const MENSAGEM_DO_CAMPO: Record<(typeof CAMPOS_DO_ENDERECO)[number], string> = {
  cep: "Informe o CEP.",
  rua: "Informe a rua.",
  numero: "Informe o número.",
  bairro: "Informe o bairro.",
  cidade: "Informe a cidade.",
  uf: "Selecione a UF.",
};

// Mesmas regras do backend (CriarPostoEntrada e CriarEnderecoEntrada). CNPJ, telefone e CEP
// aceitam máscara: o service manda só os dígitos. O endereço é tudo ou nada: com qualquer campo
// preenchido, os obrigatórios precisam estar todos.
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
  endereco: z
    .object({
      cep: opcional(z.string().refine((valor) => digitos(valor).length === 8, "O CEP tem 8 dígitos.")),
      rua: z.string().trim().max(255, "Rua muito longa."),
      numero: z.string().trim().max(20, "Número muito longo."),
      complemento: z.string().trim().max(255, "Complemento muito longo."),
      bairro: z.string().trim().max(255, "Bairro muito longo."),
      cidade: z.string().trim().max(255, "Cidade muito longa."),
      uf: z.string(),
    })
    .superRefine((endereco, contexto) => {
      const isPreenchido = Object.values(endereco).some((valor) => valor.trim() !== "");
      if (!isPreenchido) return;
      for (const campo of CAMPOS_DO_ENDERECO) {
        if (endereco[campo].trim() === "") {
          contexto.addIssue({ code: "custom", path: [campo], message: MENSAGEM_DO_CAMPO[campo] });
        }
      }
    }),
});

type PostoFormData = z.infer<typeof postoSchema>;

/**
 * EXPORTS
 */
export type { PostoFormData };
export { postoSchema };
