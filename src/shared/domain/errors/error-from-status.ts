/**
 * IMPORTS
 */
import type { AppError } from "./app-error";
import {
  BadRequestError,
  ForbiddenError,
  NotFoundError,
  UnauthorizedError,
  UnexpectedError,
  UnprocessableEntityError,
} from "./http-errors";

// Status (HTTP ou o `code` que a API manda no corpo) → erro do domínio.
// Sem `message`, cada erro usa a mensagem padrão.
const errorFromStatus = (status: number, message?: string): AppError => {
  switch (status) {
    case 400:
      return new BadRequestError(message);
    case 401:
      return new UnauthorizedError(message);
    case 403:
      return new ForbiddenError(message);
    case 404:
      return new NotFoundError(message);
    case 422:
      return new UnprocessableEntityError(message);
    default:
      return new UnexpectedError(message, status);
  }
};

/**
 * EXPORTS
 */
export { errorFromStatus };
