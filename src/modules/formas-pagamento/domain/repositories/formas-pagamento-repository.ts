/**
 * IMPORTS
 */
import type {
  CriarFormaPagamentoRequest,
  DefinirFormaPagamentoDaEmpresaRequest,
  FormaPagamento,
  FormaPagamentoDaEmpresaResponse,
  ListarFormasPagamentoDaEmpresaRequest,
} from "@/shared/interfaces/http/formas-pagamento/forma-pagamento-da-empresa";

interface IFormasPagamentoRepository {
  /** As formas de pagamento, com o que está liberado na empresa. */
  listarDaEmpresa(params: ListarFormasPagamentoDaEmpresaRequest): Promise<FormaPagamentoDaEmpresaResponse[]>;
  /** Libera ou bloqueia a forma de pagamento na empresa. */
  definirNaEmpresa(
    forma: FormaPagamento,
    dados: DefinirFormaPagamentoDaEmpresaRequest,
  ): Promise<FormaPagamentoDaEmpresaResponse>;
  /** Cria uma forma de pagamento só para a empresa (nasce liberada). */
  criar(dados: CriarFormaPagamentoRequest): Promise<FormaPagamentoDaEmpresaResponse>;
}

/**
 * EXPORTS
 */
export type { IFormasPagamentoRepository };
