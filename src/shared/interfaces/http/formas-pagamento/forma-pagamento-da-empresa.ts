/**
 * IMPORTS
 */

/** Código da forma de pagamento (ex.: "pix"). As padrão valem para todas as empresas; as criadas no painel, só para a dona. */
type FormaPagamento = string;

/** Forma de pagamento numa empresa: `ativo` = liberada para o motorista da empresa. */
type FormaPagamentoDaEmpresaResponse = {
  forma: FormaPagamento;
  nome: string;
  /** `true` = padrão do sistema; `false` = criada pela empresa no painel. */
  padrao: boolean;
  ativo: boolean;
};

/** Query de GET /formas-pagamento/empresa: o admin (sem empresa) informa qual; o gestor omite. */
type ListarFormasPagamentoDaEmpresaRequest = {
  empresaId?: string;
};

/** Corpo de PATCH /formas-pagamento/:forma/empresa. */
type DefinirFormaPagamentoDaEmpresaRequest = {
  ativo: boolean;
  empresaId?: string;
};

/** Corpo de POST /formas-pagamento (contrato `CriarFormaPagamentoEntrada`). */
type CriarFormaPagamentoRequest = {
  nome: string;
  /** Só o admin (sem empresa na sessão) informa; o gestor usa a própria. */
  empresaId?: string;
};

/**
 * EXPORTS
 */
export type {
  CriarFormaPagamentoRequest,
  DefinirFormaPagamentoDaEmpresaRequest,
  FormaPagamento,
  FormaPagamentoDaEmpresaResponse,
  ListarFormasPagamentoDaEmpresaRequest,
};
