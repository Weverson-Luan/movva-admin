/**
 * IMPORTS
 */
import type { IFormasPagamentoRepository } from "@/modules/formas-pagamento/domain/repositories/formas-pagamento-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type {
  FormaPagamento,
  FormaPagamentoDaEmpresaResponse,
} from "@/shared/interfaces/http/formas-pagamento/forma-pagamento-da-empresa";

type DefinirFormaPagamentoDaEmpresaParams = {
  forma: FormaPagamento;
  ativo: boolean;
  /** Só o admin (sem empresa na sessão) informa; o gestor usa a própria. */
  empresaId?: string;
};

/** Libera ou bloqueia a forma de pagamento na empresa: bloqueada, o motorista não a escolhe mais. */
class DefinirFormaPagamentoDaEmpresaService {
  constructor(private readonly formasPagamentoRepository: IFormasPagamentoRepository) {}

  async execute({
    forma,
    ativo,
    empresaId,
  }: DefinirFormaPagamentoDaEmpresaParams): Promise<FormaPagamentoDaEmpresaResponse> {
    try {
      return await this.formasPagamentoRepository.definirNaEmpresa(forma, empresaId ? { ativo, empresaId } : { ativo });
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export type { DefinirFormaPagamentoDaEmpresaParams };
export { DefinirFormaPagamentoDaEmpresaService };
