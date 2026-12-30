/**
 * IMPORTS
 */
import type { PaginaResponse } from "@/shared/interfaces/http/api-response";
import type { ListarVeiculosRequest, VeiculoResponse } from "@/shared/interfaces/http/veiculos/veiculo";

interface IVeiculosRepository {
  /** Uma página dos veículos da empresa, por placa. */
  listar(params: ListarVeiculosRequest): Promise<PaginaResponse<VeiculoResponse>>;
}

/**
 * EXPORTS
 */
export type { IVeiculosRepository };
