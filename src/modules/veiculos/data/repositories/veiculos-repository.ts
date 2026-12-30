/**
 * IMPORTS
 */
import type { AxiosInstance } from "axios";
import type { IVeiculosRepository } from "@/modules/veiculos/domain/repositories/veiculos-repository";
import type { ApiResponse, PaginaResponse } from "@/shared/interfaces/http/api-response";
import type { ListarVeiculosRequest, VeiculoResponse } from "@/shared/interfaces/http/veiculos/veiculo";

class VeiculosRepository implements IVeiculosRepository {
  constructor(private readonly http: AxiosInstance) {}

  async listar(params: ListarVeiculosRequest): Promise<PaginaResponse<VeiculoResponse>> {
    const { data } = await this.http.get<ApiResponse<PaginaResponse<VeiculoResponse>>>("/veiculos/empresa", { params });
    return data.data;
  }
}

/**
 * EXPORTS
 */
export { VeiculosRepository };
