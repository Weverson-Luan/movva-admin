/**
 * IMPORTS
 */
import type { IFornecedoresRepository } from "@/modules/fornecedores/domain/repositories/fornecedores-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { FornecedorResponse } from "@/shared/interfaces/http/fornecedores/fornecedor";

/** Um fornecedor, com o endereço quando houver (para a edição). */
class BuscarFornecedorService {
  constructor(private readonly fornecedoresRepository: IFornecedoresRepository) {}

  async execute(fornecedorId: string): Promise<FornecedorResponse> {
    try {
      return await this.fornecedoresRepository.buscarPorId(fornecedorId);
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export { BuscarFornecedorService };
