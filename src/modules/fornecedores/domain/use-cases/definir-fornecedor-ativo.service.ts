/**
 * IMPORTS
 */
import type { IFornecedoresRepository } from "@/modules/fornecedores/domain/repositories/fornecedores-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { FornecedorResponse } from "@/shared/interfaces/http/fornecedores/fornecedor";

type DefinirFornecedorAtivoParams = {
  fornecedorId: string;
  ativo: boolean;
};

/** Ativa ou desativa o fornecedor: desativado, o motorista não o escolhe mais na manutenção. */
class DefinirFornecedorAtivoService {
  constructor(private readonly fornecedoresRepository: IFornecedoresRepository) {}

  async execute({ fornecedorId, ativo }: DefinirFornecedorAtivoParams): Promise<FornecedorResponse> {
    try {
      return await this.fornecedoresRepository.editar(fornecedorId, { ativo });
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export type { DefinirFornecedorAtivoParams };
export { DefinirFornecedorAtivoService };
