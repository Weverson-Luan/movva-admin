/**
 * IMPORTS
 */
import type { IMotoristasRepository } from "@/modules/motoristas/domain/repositories/motoristas-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type {
  AtualizarFotoMotoristaRequest,
  MotoristaDetalhesResponse,
} from "@/shared/interfaces/http/motoristas/motorista";

class AtualizarFotoMotoristaService {
  constructor(private readonly motoristasRepository: IMotoristasRepository) {}

  async execute(dados: AtualizarFotoMotoristaRequest): Promise<MotoristaDetalhesResponse> {
    try {
      return await this.motoristasRepository.atualizarFoto(dados);
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export { AtualizarFotoMotoristaService };
