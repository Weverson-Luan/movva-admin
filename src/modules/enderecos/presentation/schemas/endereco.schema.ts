/**
 * IMPORTS
 */
import { z } from "zod";
import type { EnderecoResponse } from "@/shared/interfaces/http/enderecos/endereco";
import { formatarCep } from "@/shared/utils/mascaras";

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

// Seção de endereço dos formulários (posto, fornecedor), com as regras de CriarEnderecoEntrada.
// É tudo ou nada: com qualquer campo preenchido, os obrigatórios precisam estar todos. O CEP aceita
// máscara: o service manda só os dígitos.
const enderecoFormSchema = z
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
  });

type EnderecoFormData = z.infer<typeof enderecoFormSchema>;

const ENDERECO_VAZIO: EnderecoFormData = {
  cep: "",
  rua: "",
  numero: "",
  complemento: "",
  bairro: "",
  cidade: "",
  uf: "",
};

/** Endereço da API → seção do formulário (CEP com máscara); sem endereço, a seção vazia. */
const toEnderecoFormulario = (endereco: EnderecoResponse | null): EnderecoFormData =>
  endereco
    ? {
        cep: formatarCep(endereco.cep),
        rua: endereco.rua,
        numero: endereco.numero,
        complemento: endereco.complemento ?? "",
        bairro: endereco.bairro,
        cidade: endereco.cidade,
        uf: endereco.uf,
      }
    : ENDERECO_VAZIO;

/**
 * EXPORTS
 */
export type { EnderecoFormData };
export { ENDERECO_VAZIO, enderecoFormSchema, toEnderecoFormulario };
