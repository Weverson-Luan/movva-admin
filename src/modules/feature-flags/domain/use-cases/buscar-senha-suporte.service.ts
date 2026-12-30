/**
 * IMPORTS
 */
import type { IFeatureFlagsRepository } from "@/modules/feature-flags/domain/repositories/feature-flags-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { SenhaSuporteResponse } from "@/shared/interfaces/http/feature-flags/senha-suporte";

/** Senha do suporte da empresa (a do gestor, ou a informada pelo admin). */
class BuscarSenhaSuporteService {
  constructor(private readonly featureFlagsRepository: IFeatureFlagsRepository) {}

  async execute(empresaId?: string): Promise<SenhaSuporteResponse> {
    try {
      return await this.featureFlagsRepository.buscarSenhaSuporte(empresaId ? { empresaId } : {});
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export { BuscarSenhaSuporteService };
