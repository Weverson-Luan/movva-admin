/**
 * IMPORTS
 */
import type { IMotoristasRepository } from "@/modules/motoristas/domain/repositories/motoristas-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type {
  ListarMotoristasRequest,
  MotoristasPaginadosResponse,
} from "@/shared/interfaces/http/motoristas/motorista";

class ListarMotoristasService {
  constructor(private readonly motoristasRepository: IMotoristasRepository) {}

  async execute(params: ListarMotoristasRequest): Promise<MotoristasPaginadosResponse> {
    try {
      return await this.motoristasRepository.listar(params);
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export { ListarMotoristasService };
