/**
 * IMPORTS
 */
import type { ICombustiveisRepository } from "@/modules/combustiveis/domain/repositories/combustiveis-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { CombustivelResponse } from "@/shared/interfaces/http/combustiveis/combustivel";

/** Todos os combustíveis cadastrados, ativos e inativos, por nome. */
class ListarCombustiveisService {
  constructor(private readonly combustiveisRepository: ICombustiveisRepository) {}

  async execute(): Promise<CombustivelResponse[]> {
    try {
      return await this.combustiveisRepository.listar();
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export { ListarCombustiveisService };
