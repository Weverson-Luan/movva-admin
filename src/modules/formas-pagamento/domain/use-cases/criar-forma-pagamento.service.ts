/**
 * IMPORTS
 */
import type { IFormasPagamentoRepository } from "@/modules/formas-pagamento/domain/repositories/formas-pagamento-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { FormaPagamentoDaEmpresaResponse } from "@/shared/interfaces/http/formas-pagamento/forma-pagamento-da-empresa";

type CriarFormaPagamentoEntrada = {
  nome: string;
  /** Só o admin (sem empresa na sessão) informa; o gestor usa a própria. */
  empresaId?: string;
};

/**
 * Cria uma forma de pagamento só para a empresa; nasce liberada. O código vem do nome (gerado no
 * backend); nome repetido responde 409 com a mensagem do backend.
 */
class CriarFormaPagamentoService {
  constructor(private readonly formasPagamentoRepository: IFormasPagamentoRepository) {}

  async execute({ nome, empresaId }: CriarFormaPagamentoEntrada): Promise<FormaPagamentoDaEmpresaResponse> {
    try {
      const nomeLimpo = nome.trim();
      return await this.formasPagamentoRepository.criar(
        empresaId ? { nome: nomeLimpo, empresaId } : { nome: nomeLimpo },
      );
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export type { CriarFormaPagamentoEntrada };
export { CriarFormaPagamentoService };
