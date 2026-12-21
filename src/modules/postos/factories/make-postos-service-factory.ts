/**
 * IMPORTS
 */
import { EnderecosRepository } from "@/modules/enderecos/data/repositories/enderecos-repository";
import { PostosRepository } from "@/modules/postos/data/repositories/postos-repository";
import { BuscarPostoService } from "@/modules/postos/domain/use-cases/buscar-posto.service";
import { DefinirPostoAtivoService } from "@/modules/postos/domain/use-cases/definir-posto-ativo.service";
import { ListarPostosService } from "@/modules/postos/domain/use-cases/listar-postos.service";
import { SalvarPostoService } from "@/modules/postos/domain/use-cases/salvar-posto.service";
import { apiClient } from "@/shared/data/infra/http/axios";

const makeListarPostosServiceFactory = () => new ListarPostosService(new PostosRepository(apiClient));

const makeBuscarPostoServiceFactory = () => new BuscarPostoService(new PostosRepository(apiClient));

const makeSalvarPostoServiceFactory = () =>
  new SalvarPostoService(new PostosRepository(apiClient), new EnderecosRepository(apiClient));

const makeDefinirPostoAtivoServiceFactory = () => new DefinirPostoAtivoService(new PostosRepository(apiClient));

/**
 * EXPORTS
 */
export {
  makeBuscarPostoServiceFactory,
  makeDefinirPostoAtivoServiceFactory,
  makeListarPostosServiceFactory,
  makeSalvarPostoServiceFactory,
};
