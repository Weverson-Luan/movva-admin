/**
 * IMPORTS
 */
import type { IPostosRepository } from "@/modules/postos/domain/repositories/postos-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { PostoResponse } from "@/shared/interfaces/http/postos/posto";

type DefinirPostoAtivoParams = {
  postoId: string;
  ativo: boolean;
};

/** Ativa ou desativa o posto: desativado, o motorista não o escolhe mais no abastecimento. */
class DefinirPostoAtivoService {
  constructor(private readonly postosRepository: IPostosRepository) {}

  async execute({ postoId, ativo }: DefinirPostoAtivoParams): Promise<PostoResponse> {
    try {
      return await this.postosRepository.editar(postoId, { ativo });
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export type { DefinirPostoAtivoParams };
export { DefinirPostoAtivoService };
