/**
 * IMPORTS
 */
import { z } from "zod";
import { gerarSlugTipoAtividade } from "@/modules/tipos-atividades/domain/rules/slug-tipo-atividade";

// Mesmas regras do backend (CriarTipoAtividadeEntrada). O identificador sai do nome, então o
// nome precisa ter ao menos 3 letras/números aproveitáveis, começando com letra.
const novoTipoAtividadeSchema = z.object({
  nome: z
    .string()
    .trim()
    .min(2, "Informe o nome da atividade.")
    .max(100, "Nome muito longo.")
    .refine((nome) => gerarSlugTipoAtividade(nome).length >= 3, "Use ao menos 3 letras no nome."),
  descricao: z.string().trim().max(255, "Descrição muito longa."),
  categoria: z.enum(["trabalho", "descanso", "outros"], { message: "Selecione a categoria." }),
  contaComoDirecao: z.boolean(),
  ordem: z.union([z.literal(""), z.string().regex(/^\d{1,4}$/, "Use um número inteiro (0 ou mais).")]),
});

type NovoTipoAtividadeFormData = z.infer<typeof novoTipoAtividadeSchema>;

/**
 * EXPORTS
 */
export type { NovoTipoAtividadeFormData };
export { novoTipoAtividadeSchema };
