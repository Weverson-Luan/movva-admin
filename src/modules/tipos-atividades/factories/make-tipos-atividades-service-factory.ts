/**
 * IMPORTS
 */
import { TiposAtividadesRepository } from "@/modules/tipos-atividades/data/repositories/tipos-atividades-repository";
import { CriarTipoAtividadeService } from "@/modules/tipos-atividades/domain/use-cases/criar-tipo-atividade.service";
import { DefinirTipoAtividadeDaEmpresaService } from "@/modules/tipos-atividades/domain/use-cases/definir-tipo-atividade-da-empresa.service";
import { ListarTiposAtividadesDaEmpresaService } from "@/modules/tipos-atividades/domain/use-cases/listar-tipos-atividades-da-empresa.service";
import { apiClient } from "@/shared/data/infra/http/axios";

const makeListarTiposAtividadesDaEmpresaServiceFactory = () =>
  new ListarTiposAtividadesDaEmpresaService(new TiposAtividadesRepository(apiClient));

const makeDefinirTipoAtividadeDaEmpresaServiceFactory = () =>
  new DefinirTipoAtividadeDaEmpresaService(new TiposAtividadesRepository(apiClient));

const makeCriarTipoAtividadeServiceFactory = () =>
  new CriarTipoAtividadeService(new TiposAtividadesRepository(apiClient));

/**
 * EXPORTS
 */
export {
  makeCriarTipoAtividadeServiceFactory,
  makeDefinirTipoAtividadeDaEmpresaServiceFactory,
  makeListarTiposAtividadesDaEmpresaServiceFactory,
};
