/**
 * IMPORTS
 */
import type { IFeatureFlagsRepository } from "@/modules/feature-flags/domain/repositories/feature-flags-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { FeatureFlagDaEmpresaResponse } from "@/shared/interfaces/http/feature-flags/feature-flag-da-empresa";

type DefinirFeatureFlagDaEmpresaParams = {
  featureFlagId: string;
  ativo: boolean;
  /** Só o admin (sem empresa na sessão) informa; o gestor usa a própria. */
  empresaId?: string;
};

/** Liga ou desliga a funcionalidade na empresa: o app dos motoristas muda ao sincronizar. */
class DefinirFeatureFlagDaEmpresaService {
  constructor(private readonly featureFlagsRepository: IFeatureFlagsRepository) {}

  async execute({
    featureFlagId,
    ativo,
    empresaId,
  }: DefinirFeatureFlagDaEmpresaParams): Promise<FeatureFlagDaEmpresaResponse> {
    try {
      return await this.featureFlagsRepository.definirNaEmpresa(
        featureFlagId,
        empresaId ? { ativo, empresaId } : { ativo },
      );
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export type { DefinirFeatureFlagDaEmpresaParams };
export { DefinirFeatureFlagDaEmpresaService };
