/**
 * IMPORTS
 */
import { VeiculosRepository } from "@/modules/veiculos/data/repositories/veiculos-repository";
import { ListarVeiculosAtivosService } from "@/modules/veiculos/domain/use-cases/listar-veiculos-ativos.service";
import { apiClient } from "@/shared/data/infra/http/axios";

const makeListarVeiculosAtivosServiceFactory = () => new ListarVeiculosAtivosService(new VeiculosRepository(apiClient));

/**
 * EXPORTS
 */
export { makeListarVeiculosAtivosServiceFactory };
