/**
 * IMPORTS
 */
import { z } from "zod";
import { motivoDaChaveInvalida } from "@/modules/viagens/domain/rules/chave-de-acesso";

const TAMANHO_MAXIMO_DO_PDF_EM_BYTES = 10 * 1024 * 1024;

// Mesmas regras do backend (AnexarDocumentoViagemEntrada): documento fiscal precisa da chave ou do
// número; "outro" precisa dizer o que é.
const documentoViagemSchema = z
  .object({
    tipo: z.enum(["mdfe", "cte", "nfe", "outro"]),
    /** Entrega do documento; "" = da viagem toda. */
    paradaId: z.string(),
    numero: z.string().trim().max(20, "O número tem no máximo 20 caracteres."),
    chave: z.string(),
    descricao: z.string().trim().max(150, "A descrição tem no máximo 150 caracteres."),
    arquivo: z
      .custom<File | null>((valor) => valor === null || valor instanceof File)
      .refine((arquivo) => !arquivo || arquivo.type === "application/pdf", "O arquivo precisa ser PDF.")
      .refine((arquivo) => !arquivo || arquivo.size <= TAMANHO_MAXIMO_DO_PDF_EM_BYTES, "O PDF tem no máximo 10 MB."),
  })
  .superRefine(({ tipo, numero, chave, descricao }, contexto) => {
    if (tipo === "outro") {
      if (descricao === "") {
        contexto.addIssue({ code: "custom", path: ["descricao"], message: "Informe o que é o documento." });
      }
      return;
    }
    if (chave === "" && numero === "") {
      contexto.addIssue({ code: "custom", path: ["chave"], message: "Informe a chave de acesso ou o número." });
      return;
    }
    const motivo = chave === "" ? null : motivoDaChaveInvalida(chave, tipo);
    if (motivo) contexto.addIssue({ code: "custom", path: ["chave"], message: motivo });
  });

type DocumentoViagemFormData = z.infer<typeof documentoViagemSchema>;

/**
 * EXPORTS
 */
export type { DocumentoViagemFormData };
export { documentoViagemSchema };
