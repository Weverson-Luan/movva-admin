/**
 * IMPORTS
 */
import type { IPostosRepository } from "@/modules/postos/domain/repositories/postos-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { PaginaResponse } from "@/shared/interfaces/http/api-response";
import type { ListarPostosRequest, PostoResponse } from "@/shared/interfaces/http/postos/posto";

/** Uma página de postos (valem para todas as empresas). */
class ListarPostosService {
  constructor(private readonly postosRepository: IPostosRepository) {}

  async execute(params: ListarPostosRequest): Promise<PaginaResponse<PostoResponse>> {
    try {
      return await this.postosRepository.listar(params);
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export { ListarPostosService };
