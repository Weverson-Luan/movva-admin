/**
 * IMPORTS
 */
import type { IFeatureFlagsRepository } from "@/modules/feature-flags/domain/repositories/feature-flags-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { MotoristasDaFeatureFlagResponse } from "@/shared/interfaces/http/feature-flags/motoristas-da-feature-flag";

/** Os motoristas da empresa (a do gestor, ou a informada pelo admin) numa funcionalidade. */
class ListarMotoristasDaFeatureFlagService {
  constructor(private readonly featureFlagsRepository: IFeatureFlagsRepository) {}

  async execute(featureFlagId: string, empresaId?: string): Promise<MotoristasDaFeatureFlagResponse> {
    try {
      return await this.featureFlagsRepository.listarMotoristas(featureFlagId, empresaId ? { empresaId } : {});
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export { ListarMotoristasDaFeatureFlagService };
