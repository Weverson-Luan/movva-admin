/**
 * IMPORTS
 */
import type { IFeatureFlagsRepository } from "@/modules/feature-flags/domain/repositories/feature-flags-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";

type DefinirFeatureFlagDoMotoristaParams = {
  featureFlagId: string;
  usuarioId: string;
  /** null = sem valor próprio: o motorista volta a seguir a empresa. */
  ativo: boolean | null;
};

/** Liga, desliga ou devolve à empresa a funcionalidade de um motorista só. */
class DefinirFeatureFlagDoMotoristaService {
  constructor(private readonly featureFlagsRepository: IFeatureFlagsRepository) {}

  async execute({ featureFlagId, usuarioId, ativo }: DefinirFeatureFlagDoMotoristaParams): Promise<void> {
    try {
      if (ativo === null) {
        await this.featureFlagsRepository.removerDoMotorista(featureFlagId, usuarioId);
        return;
      }
      await this.featureFlagsRepository.definirNoMotorista(featureFlagId, usuarioId, { ativo });
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export type { DefinirFeatureFlagDoMotoristaParams };
export { DefinirFeatureFlagDoMotoristaService };
