/**
 * IMPORTS
 */
import { CombustiveisRepository } from "@/modules/combustiveis/data/repositories/combustiveis-repository";
import { CriarCombustivelService } from "@/modules/combustiveis/domain/use-cases/criar-combustivel.service";
import { DefinirCombustivelAtivoService } from "@/modules/combustiveis/domain/use-cases/definir-combustivel-ativo.service";
import { ListarCombustiveisService } from "@/modules/combustiveis/domain/use-cases/listar-combustiveis.service";
import { apiClient } from "@/shared/data/infra/http/axios";

const makeListarCombustiveisServiceFactory = () => new ListarCombustiveisService(new CombustiveisRepository(apiClient));

const makeCriarCombustivelServiceFactory = () => new CriarCombustivelService(new CombustiveisRepository(apiClient));

const makeDefinirCombustivelAtivoServiceFactory = () =>
  new DefinirCombustivelAtivoService(new CombustiveisRepository(apiClient));

/**
 * EXPORTS
 */
export {
  makeCriarCombustivelServiceFactory,
  makeDefinirCombustivelAtivoServiceFactory,
  makeListarCombustiveisServiceFactory,
};
