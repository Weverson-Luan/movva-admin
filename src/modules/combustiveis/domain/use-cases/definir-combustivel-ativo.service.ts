/**
 * IMPORTS
 */
import type { ICombustiveisRepository } from "@/modules/combustiveis/domain/repositories/combustiveis-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { CombustivelResponse } from "@/shared/interfaces/http/combustiveis/combustivel";

type DefinirCombustivelAtivoParams = {
  combustivelId: string;
  ativo: boolean;
};

/** Ativa ou desativa o combustível: desativado, o motorista não o escolhe mais no abastecimento. */
class DefinirCombustivelAtivoService {
  constructor(private readonly combustiveisRepository: ICombustiveisRepository) {}

  async execute({ combustivelId, ativo }: DefinirCombustivelAtivoParams): Promise<CombustivelResponse> {
    try {
      return await this.combustiveisRepository.editar(combustivelId, { ativo });
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export type { DefinirCombustivelAtivoParams };
export { DefinirCombustivelAtivoService };
