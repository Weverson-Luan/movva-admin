/**
 * IMPORTS
 */
import type { IViagensRepository } from "@/modules/viagens/domain/repositories/viagens-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";

/** Cancela a viagem: ela sai do app do motorista e libera o veículo. Não tem volta. */
class CancelarViagemService {
  constructor(private readonly viagensRepository: IViagensRepository) {}

  async execute(viagemId: string): Promise<void> {
    try {
      return await this.viagensRepository.cancelar(viagemId);
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export { CancelarViagemService };
