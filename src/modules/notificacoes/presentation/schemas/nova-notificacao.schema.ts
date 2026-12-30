/**
 * IMPORTS
 */
import { z } from "zod";

const TAMANHO_MAXIMO_DO_TITULO = 120;
const TAMANHO_MAXIMO_DA_MENSAGEM = 1000;

// Mesmas regras do backend (EnviarNotificacaoEntrada). `empresaId` só é exigido do admin e os
// motoristas são conferidos no view-model, que sabe quem é da empresa. Os arquivos ficam fora do form.
const novaNotificacaoSchema = z.object({
  empresaId: z.string(),
  tipo: z.enum(["aviso", "jornada", "viagem", "documento"]),
  titulo: z
    .string()
    .trim()
    .min(1, "Informe o título.")
    .max(TAMANHO_MAXIMO_DO_TITULO, `O título tem no máximo ${TAMANHO_MAXIMO_DO_TITULO} caracteres.`),
  mensagem: z
    .string()
    .trim()
    .min(1, "Informe a mensagem.")
    .max(TAMANHO_MAXIMO_DA_MENSAGEM, `A mensagem tem no máximo ${TAMANHO_MAXIMO_DA_MENSAGEM} caracteres.`),
  exigeReconhecimentoFacial: z.boolean(),
  destinatarios: z.enum(["todos", "escolhidos"]),
  motoristaIds: z.array(z.string()),
});

type NovaNotificacaoFormData = z.infer<typeof novaNotificacaoSchema>;

/**
 * EXPORTS
 */
export type { NovaNotificacaoFormData };
export { novaNotificacaoSchema, TAMANHO_MAXIMO_DA_MENSAGEM, TAMANHO_MAXIMO_DO_TITULO };
