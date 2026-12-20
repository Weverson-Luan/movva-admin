/**
 * IMPORTS
 */
import type { AxiosInstance } from "axios";
import type { IEmpresasRepository } from "@/modules/empresas/domain/repositories/empresas-repository";
import type { ApiResponse } from "@/shared/interfaces/http/api-response";
import type {
  EmpresaResponse,
  EmpresasPaginadasResponse,
  ListarEmpresasRequest,
} from "@/shared/interfaces/http/empresas/empresa";

class EmpresasRepository implements IEmpresasRepository {
  constructor(private readonly http: AxiosInstance) {}

  async listar(params: ListarEmpresasRequest): Promise<EmpresasPaginadasResponse> {
    const { data } = await this.http.get<ApiResponse<EmpresasPaginadasResponse>>("/empresas", { params });
    return data.data;
  }

  async buscarPorId(id: string): Promise<EmpresaResponse> {
    const { data } = await this.http.get<ApiResponse<EmpresaResponse>>(`/empresas/${id}`);
    return data.data;
  }
}

/**
 * EXPORTS
 */
export { EmpresasRepository };
