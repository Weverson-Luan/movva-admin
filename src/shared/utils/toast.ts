/**
 * IMPORTS
 */
import { toast } from "sonner";
import { AppError, SessaoEncerradaError } from "@/shared/domain/errors";

// Mostra a mensagem que veio do backend (já dentro do AppError).
// Sessão encerrada não vira toast: a tela de login já explica (e várias consultas cairiam juntas).
const showErrorToast = (error: unknown) => {
  if (error instanceof SessaoEncerradaError) return;
  const message = error instanceof AppError ? error.message : "Algo deu errado. Tente novamente.";
  toast.error(message);
};

const showSuccessToast = (message: string) => {
  toast.success(message);
};

/**
 * EXPORTS
 */
export { showErrorToast, showSuccessToast };
