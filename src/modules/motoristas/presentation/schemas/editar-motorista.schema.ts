/**
 * IMPORTS
 */
import { z } from "zod";

/** Campo opcional: vazio passa; preenchido segue a regra. */
const opcional = <T extends z.ZodType<string>>(regra: T) => z.union([z.literal(""), regra]);

const digitos = (valor: string) => valor.replace(/\D/g, "");

// Mesmas regras do backend (EditarCadastroMotoristaEntrada). CPF, telefone e CNH aceitam máscara:
// o service manda só os dígitos. Aqui o e-mail é sempre o completo, com @.
const editarMotoristaSchema = z.object({
  nome: z.string().trim().min(2, "Informe o nome completo.").max(255, "Nome muito longo."),
  email: opcional(z.email("E-mail inválido.").max(255, "E-mail muito longo.")),
  cpf: opcional(z.string().refine((valor) => digitos(valor).length === 11, "O CPF tem 11 dígitos.")),
  telefone: opcional(
    z.string().refine((valor) => [10, 11].includes(digitos(valor).length), "Informe DDD + número (10 ou 11 dígitos)."),
  ),
  matricula: opcional(z.string().trim().max(50, "Matrícula muito longa.")),
  cnhNumero: opcional(z.string().refine((valor) => digitos(valor).length === 11, "A CNH tem 11 dígitos.")),
  cnhCategoria: z.enum(["", "C", "D", "E"]),
  cnhValidade: z.string(),
  dataAdmissao: z.string(),
  situacao: z.enum(["ativo", "afastado", "ferias", "desligado"]),
});

type EditarMotoristaFormData = z.infer<typeof editarMotoristaSchema>;

/**
 * EXPORTS
 */
export type { EditarMotoristaFormData };
export { editarMotoristaSchema };
