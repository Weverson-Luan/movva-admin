/**
 * IMPORTS
 */
import type { IAuthRepository } from "@/modules/auth/domain/repositories/auth-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { EntrarPainelRequest, EntrarPainelResponse } from "@/shared/interfaces/http/auth/entrar-painel";

class EntrarPainelService {
  constructor(private readonly authRepository: IAuthRepository) {}

  async execute({ usuario, senha }: EntrarPainelRequest): Promise<EntrarPainelResponse> {
    try {
      // O backend compara o login em minúsculas; a senha vai exatamente como digitada.
      return await this.authRepository.entrarPainel({ usuario: usuario.trim().toLowerCase(), senha });
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export { EntrarPainelService };
