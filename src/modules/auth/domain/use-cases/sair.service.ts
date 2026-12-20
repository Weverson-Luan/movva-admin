/**
 * IMPORTS
 */
import type { IAuthRepository } from "@/modules/auth/domain/repositories/auth-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { TokenRenovacaoRequest } from "@/shared/interfaces/http/auth/sessao";

class SairService {
  constructor(private readonly authRepository: IAuthRepository) {}

  async execute(dados: TokenRenovacaoRequest): Promise<void> {
    try {
      await this.authRepository.sair(dados);
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export { SairService };
