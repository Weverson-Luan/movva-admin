/**
 * IMPORTS
 */
import { TiposManutencaoRepository } from "@/modules/tipos-manutencao/data/repositories/tipos-manutencao-repository";
import { CriarTipoManutencaoService } from "@/modules/tipos-manutencao/domain/use-cases/criar-tipo-manutencao.service";
import { DefinirTipoManutencaoDaEmpresaService } from "@/modules/tipos-manutencao/domain/use-cases/definir-tipo-manutencao-da-empresa.service";
import { ListarTiposManutencaoDaEmpresaService } from "@/modules/tipos-manutencao/domain/use-cases/listar-tipos-manutencao-da-empresa.service";
import { apiClient } from "@/shared/data/infra/http/axios";

const makeListarTiposManutencaoDaEmpresaServiceFactory = () =>
  new ListarTiposManutencaoDaEmpresaService(new TiposManutencaoRepository(apiClient));

const makeDefinirTipoManutencaoDaEmpresaServiceFactory = () =>
  new DefinirTipoManutencaoDaEmpresaService(new TiposManutencaoRepository(apiClient));

const makeCriarTipoManutencaoServiceFactory = () =>
  new CriarTipoManutencaoService(new TiposManutencaoRepository(apiClient));

/**
 * EXPORTS
 */
export {
  makeCriarTipoManutencaoServiceFactory,
  makeDefinirTipoManutencaoDaEmpresaServiceFactory,
  makeListarTiposManutencaoDaEmpresaServiceFactory,
};
