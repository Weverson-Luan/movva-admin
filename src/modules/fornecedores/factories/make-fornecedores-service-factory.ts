/**
 * IMPORTS
 */
import { EnderecosRepository } from "@/modules/enderecos/data/repositories/enderecos-repository";
import { FornecedoresRepository } from "@/modules/fornecedores/data/repositories/fornecedores-repository";
import { BuscarFornecedorService } from "@/modules/fornecedores/domain/use-cases/buscar-fornecedor.service";
import { DefinirFornecedorAtivoService } from "@/modules/fornecedores/domain/use-cases/definir-fornecedor-ativo.service";
import { ListarFornecedoresService } from "@/modules/fornecedores/domain/use-cases/listar-fornecedores.service";
import { SalvarFornecedorService } from "@/modules/fornecedores/domain/use-cases/salvar-fornecedor.service";
import { apiClient } from "@/shared/data/infra/http/axios";

const makeListarFornecedoresServiceFactory = () => new ListarFornecedoresService(new FornecedoresRepository(apiClient));

const makeBuscarFornecedorServiceFactory = () => new BuscarFornecedorService(new FornecedoresRepository(apiClient));

const makeSalvarFornecedorServiceFactory = () =>
  new SalvarFornecedorService(new FornecedoresRepository(apiClient), new EnderecosRepository(apiClient));

const makeDefinirFornecedorAtivoServiceFactory = () =>
  new DefinirFornecedorAtivoService(new FornecedoresRepository(apiClient));

/**
 * EXPORTS
 */
export {
  makeBuscarFornecedorServiceFactory,
  makeDefinirFornecedorAtivoServiceFactory,
  makeListarFornecedoresServiceFactory,
  makeSalvarFornecedorServiceFactory,
};
