/**
 * IMPORTS
 */
import type { IViagensRepository } from "@/modules/viagens/domain/repositories/viagens-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { PaginaResponse } from "@/shared/interfaces/http/api-response";
import type { ListarViagensRequest, ViagemResponse } from "@/shared/interfaces/http/viagens/viagem";

/** Uma página das viagens da empresa. */
class ListarViagensService {
  constructor(private readonly viagensRepository: IViagensRepository) {}

  async execute(params: ListarViagensRequest): Promise<PaginaResponse<ViagemResponse>> {
    try {
      return await this.viagensRepository.listar(params);
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export { ListarViagensService };
