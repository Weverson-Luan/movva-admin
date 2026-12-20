/**
 * IMPORTS
 */
import type { IMotoristasRepository } from "@/modules/motoristas/domain/repositories/motoristas-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { MotoristaDetalhesResponse } from "@/shared/interfaces/http/motoristas/motorista";

class BuscarDetalhesMotoristaService {
  constructor(private readonly motoristasRepository: IMotoristasRepository) {}

  async execute(motoristaId: string): Promise<MotoristaDetalhesResponse> {
    try {
      return await this.motoristasRepository.buscarDetalhes(motoristaId);
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export { BuscarDetalhesMotoristaService };
