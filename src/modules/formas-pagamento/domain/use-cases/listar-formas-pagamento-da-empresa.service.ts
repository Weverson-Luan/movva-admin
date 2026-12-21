/**
 * IMPORTS
 */
import type { IFormasPagamentoRepository } from "@/modules/formas-pagamento/domain/repositories/formas-pagamento-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { FormaPagamentoDaEmpresaResponse } from "@/shared/interfaces/http/formas-pagamento/forma-pagamento-da-empresa";

/** As formas de pagamento da empresa (a do gestor, ou a informada pelo admin). */
class ListarFormasPagamentoDaEmpresaService {
  constructor(private readonly formasPagamentoRepository: IFormasPagamentoRepository) {}

  async execute(empresaId?: string): Promise<FormaPagamentoDaEmpresaResponse[]> {
    try {
      return await this.formasPagamentoRepository.listarDaEmpresa(empresaId ? { empresaId } : {});
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export { ListarFormasPagamentoDaEmpresaService };
