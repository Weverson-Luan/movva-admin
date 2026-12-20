/**
 * IMPORTS
 */
import type { AxiosInstance } from "axios";
import type { IDashboardRepository } from "@/modules/dashboard/domain/repositories/dashboard-repository";
import type { ApiResponse } from "@/shared/interfaces/http/api-response";
import type {
  DashboardResumoRequest,
  DashboardResumoResponse,
} from "@/shared/interfaces/http/dashboard/dashboard-resumo";
import type { LinhaDoTempoRequest, LinhaDoTempoResponse } from "@/shared/interfaces/http/dashboard/linha-do-tempo";

class DashboardRepository implements IDashboardRepository {
  constructor(private readonly http: AxiosInstance) {}

  async buscarResumo(params: DashboardResumoRequest): Promise<DashboardResumoResponse> {
    const { data } = await this.http.get<ApiResponse<DashboardResumoResponse>>("/painel/resumo", { params });
    return data.data;
  }

  async listarLinhaDoTempo(params: LinhaDoTempoRequest): Promise<LinhaDoTempoResponse> {
    const { data } = await this.http.get<ApiResponse<LinhaDoTempoResponse>>("/painel/linha-do-tempo", { params });
    return data.data;
  }
}

/**
 * EXPORTS
 */
export { DashboardRepository };
