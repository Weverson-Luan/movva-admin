/**
 * IMPORTS
 */
import { isAxiosError } from "axios";
import { AppError, errorFromStatus, NetworkError, UnexpectedError } from "@/shared/domain/errors";

// Motivo por campo de um erro de validação ({ details: [{ field, message }] }): é mais
// específico que o `message` do topo ("Os dados enviados são inválidos.").
const getDetailMessage = (details: unknown): string | undefined => {
  if (!Array.isArray(details)) return undefined;
  const detail = details.find(
    (item): item is { message: string } =>
      !!item && typeof item === "object" && typeof (item as { message?: unknown }).message === "string",
  );
  return detail?.message;
};

// Mensagem enviada pela API: o primeiro `details[].message` se houver; senão
// { message: "..." } ou { message: ["...", "..."] }.
const getApiMessage = (data: unknown): string | undefined => {
  if (!data || typeof data !== "object") return undefined;
  const detailMessage = getDetailMessage((data as { details?: unknown }).details);
  if (detailMessage) return detailMessage;
  if (!("message" in data)) return undefined;
  const { message } = data as { message: unknown };
  if (typeof message === "string") return message;
  if (Array.isArray(message) && typeof message[0] === "string") return message[0];
  return undefined;
};

// Converte qualquer erro do axios em um erro do domínio.
// A mensagem é sempre a do backend ({ "message": "..." }), que já vem pronta
// para o usuário; a mensagem padrão de cada erro só entra se ela não vier.
const mapHttpError = (error: unknown): AppError => {
  if (error instanceof AppError) return error;
  if (!isAxiosError(error)) return new UnexpectedError();
  if (!error.response) return new NetworkError();

  return errorFromStatus(error.response.status, getApiMessage(error.response.data));
};

/**
 * EXPORTS
 */
export { mapHttpError };
