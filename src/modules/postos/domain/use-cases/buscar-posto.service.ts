/**
 * IMPORTS
 */
import type { IPostosRepository } from "@/modules/postos/domain/repositories/postos-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { PostoResponse } from "@/shared/interfaces/http/postos/posto";

/** Um posto, com o endereço quando houver (para a edição). */
class BuscarPostoService {
  constructor(private readonly postosRepository: IPostosRepository) {}

  async execute(postoId: string): Promise<PostoResponse> {
    try {
      return await this.postosRepository.buscarPorId(postoId);
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export { BuscarPostoService };
