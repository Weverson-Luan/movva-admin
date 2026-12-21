/**
 * IMPORTS
 */
import { FormasPagamentoRepository } from "@/modules/formas-pagamento/data/repositories/formas-pagamento-repository";
import { CriarFormaPagamentoService } from "@/modules/formas-pagamento/domain/use-cases/criar-forma-pagamento.service";
import { DefinirFormaPagamentoDaEmpresaService } from "@/modules/formas-pagamento/domain/use-cases/definir-forma-pagamento-da-empresa.service";
import { ListarFormasPagamentoDaEmpresaService } from "@/modules/formas-pagamento/domain/use-cases/listar-formas-pagamento-da-empresa.service";
import { apiClient } from "@/shared/data/infra/http/axios";

const makeListarFormasPagamentoDaEmpresaServiceFactory = () =>
  new ListarFormasPagamentoDaEmpresaService(new FormasPagamentoRepository(apiClient));

const makeDefinirFormaPagamentoDaEmpresaServiceFactory = () =>
  new DefinirFormaPagamentoDaEmpresaService(new FormasPagamentoRepository(apiClient));

const makeCriarFormaPagamentoServiceFactory = () =>
  new CriarFormaPagamentoService(new FormasPagamentoRepository(apiClient));

/**
 * EXPORTS
 */
export {
  makeCriarFormaPagamentoServiceFactory,
  makeDefinirFormaPagamentoDaEmpresaServiceFactory,
  makeListarFormasPagamentoDaEmpresaServiceFactory,
};
