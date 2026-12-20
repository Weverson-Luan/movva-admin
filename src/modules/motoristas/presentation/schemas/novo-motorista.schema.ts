/**
 * IMPORTS
 */
import { z } from "zod";

/** Campo opcional: vazio passa; preenchido segue a regra. */
const opcional = <T extends z.ZodType<string>>(regra: T) => z.union([z.literal(""), regra]);

const digitos = (valor: string) => valor.replace(/\D/g, "");

/** Parte antes do @ (como no Gmail): letras, números e . _ % + - */
const PARTE_LOCAL_DO_EMAIL = /^[a-zA-Z0-9._%+-]+$/;

// Mesmas regras do backend (CadastrarMotoristaEntrada). CPF, telefone e CNH aceitam máscara:
// o service manda só os dígitos. E-mail: com domínio da empresa (`dominioEmail`), basta a parte
// antes do @; digitando o @, vale o e-mail completo (de qualquer domínio).
const novoMotoristaSchema = z
  .object({
    nome: z.string().trim().min(2, "Informe o nome completo.").max(255, "Nome muito longo."),
    usuario: z
      .string()
      .trim()
      .min(3, "O usuário precisa ter ao menos 3 caracteres.")
      .max(50, "Usuário muito longo.")
      .regex(/^[a-zA-Z0-9._-]+$/, "Use só letras, números, ponto, sublinhado e hífen."),
    senha: z.string().min(8, "A senha precisa ter ao menos 8 caracteres.").max(128, "Senha muito longa."),
    email: z.string().trim().max(255, "E-mail muito longo."),
    /** domínio da empresa escolhida (preenchido pela tela); "" = sem domínio, e-mail completo */
    dominioEmail: z.string(),
    cpf: opcional(z.string().refine((valor) => digitos(valor).length === 11, "O CPF tem 11 dígitos.")),
    telefone: opcional(
      z
        .string()
        .refine((valor) => [10, 11].includes(digitos(valor).length), "Informe DDD + número (10 ou 11 dígitos)."),
    ),
    empresaId: z.string().min(1, "Selecione a empresa."),
    matricula: opcional(z.string().trim().max(50, "Matrícula muito longa.")),
    cnhNumero: opcional(z.string().refine((valor) => digitos(valor).length === 11, "A CNH tem 11 dígitos.")),
    cnhCategoria: z.enum(["", "C", "D", "E"]),
    cnhValidade: z.string(),
    dataAdmissao: z.string(),
  })
  .superRefine(({ email, dominioEmail }, contexto) => {
    if (email === "") return;
    const erro = (message: string) => contexto.addIssue({ code: "custom", path: ["email"], message });

    if (email.includes("@")) {
      if (!z.email().safeParse(email).success) erro("E-mail inválido.");
      return;
    }
    if (dominioEmail === "") {
      erro("Informe o e-mail completo, com @.");
      return;
    }
    if (!PARTE_LOCAL_DO_EMAIL.test(email)) erro("Use só letras, números e . _ - antes do @.");
  });

type NovoMotoristaFormData = z.infer<typeof novoMotoristaSchema>;

/**
 * EXPORTS
 */
export type { NovoMotoristaFormData };
export { novoMotoristaSchema };
