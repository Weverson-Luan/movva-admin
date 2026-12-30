/**
 * IMPORTS
 */
import type { IViagensRepository } from "@/modules/viagens/domain/repositories/viagens-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { ViagemComParadasResponse } from "@/shared/interfaces/http/viagens/viagem";

/** Uma viagem com as entregas e os documentos. */
class BuscarViagemService {
  constructor(private readonly viagensRepository: IViagensRepository) {}

  async execute(viagemId: string): Promise<ViagemComParadasResponse> {
    try {
      return await this.viagensRepository.buscarPorId(viagemId);
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export { BuscarViagemService };
