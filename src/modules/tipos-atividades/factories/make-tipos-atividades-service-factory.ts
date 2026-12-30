/**
 * IMPORTS
 */
import { TiposAtividadesRepository } from "@/modules/tipos-atividades/data/repositories/tipos-atividades-repository";
import { BuscarTipoAtividadeService } from "@/modules/tipos-atividades/domain/use-cases/buscar-tipo-atividade.service";
import { DefinirTipoAtividadeDaEmpresaService } from "@/modules/tipos-atividades/domain/use-cases/definir-tipo-atividade-da-empresa.service";
import { ListarTiposAtividadesDaEmpresaService } from "@/modules/tipos-atividades/domain/use-cases/listar-tipos-atividades-da-empresa.service";
import { SalvarTipoAtividadeService } from "@/modules/tipos-atividades/domain/use-cases/salvar-tipo-atividade.service";
import { apiClient } from "@/shared/data/infra/http/axios";

const makeListarTiposAtividadesDaEmpresaServiceFactory = () =>
  new ListarTiposAtividadesDaEmpresaService(new TiposAtividadesRepository(apiClient));

const makeDefinirTipoAtividadeDaEmpresaServiceFactory = () =>
  new DefinirTipoAtividadeDaEmpresaService(new TiposAtividadesRepository(apiClient));

const makeBuscarTipoAtividadeServiceFactory = () =>
  new BuscarTipoAtividadeService(new TiposAtividadesRepository(apiClient));

const makeSalvarTipoAtividadeServiceFactory = () =>
  new SalvarTipoAtividadeService(new TiposAtividadesRepository(apiClient));

/**
 * EXPORTS
 */
export {
  makeBuscarTipoAtividadeServiceFactory,
  makeDefinirTipoAtividadeDaEmpresaServiceFactory,
  makeListarTiposAtividadesDaEmpresaServiceFactory,
  makeSalvarTipoAtividadeServiceFactory,
};
