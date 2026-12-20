/**
 * IMPORTS
 */
import type { IEmpresasRepository } from "@/modules/empresas/domain/repositories/empresas-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { EmpresaResponse } from "@/shared/interfaces/http/empresas/empresa";

class BuscarEmpresaService {
  constructor(private readonly empresasRepository: IEmpresasRepository) {}

  async execute(id: string): Promise<EmpresaResponse> {
    try {
      return await this.empresasRepository.buscarPorId(id);
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export { BuscarEmpresaService };
