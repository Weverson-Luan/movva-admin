/**
 * IMPORTS
 */
import type { IFornecedoresRepository } from "@/modules/fornecedores/domain/repositories/fornecedores-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { PaginaResponse } from "@/shared/interfaces/http/api-response";
import type {
  FornecedorResponse,
  ListarFornecedoresDaEmpresaRequest,
} from "@/shared/interfaces/http/fornecedores/fornecedor";

/** Uma página dos fornecedores da empresa (a do gestor, ou a informada pelo admin). */
class ListarFornecedoresService {
  constructor(private readonly fornecedoresRepository: IFornecedoresRepository) {}

  async execute(params: ListarFornecedoresDaEmpresaRequest): Promise<PaginaResponse<FornecedorResponse>> {
    try {
      const busca = params.busca?.trim();
      return await this.fornecedoresRepository.listarDaEmpresa({ ...params, busca: busca || undefined });
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export { ListarFornecedoresService };
