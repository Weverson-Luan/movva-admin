/**
 * IMPORTS
 */
import type { IFeatureFlagsRepository } from "@/modules/feature-flags/domain/repositories/feature-flags-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { FeatureFlagDaEmpresaResponse } from "@/shared/interfaces/http/feature-flags/feature-flag-da-empresa";

/** As funcionalidades da empresa (a do gestor, ou a informada pelo admin). */
class ListarFeatureFlagsDaEmpresaService {
  constructor(private readonly featureFlagsRepository: IFeatureFlagsRepository) {}

  async execute(empresaId?: string): Promise<FeatureFlagDaEmpresaResponse[]> {
    try {
      return await this.featureFlagsRepository.listarDaEmpresa(empresaId ? { empresaId } : {});
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export { ListarFeatureFlagsDaEmpresaService };
