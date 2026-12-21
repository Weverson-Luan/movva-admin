/**
 * IMPORTS
 */
import type { AxiosInstance } from "axios";
import type { ICombustiveisRepository } from "@/modules/combustiveis/domain/repositories/combustiveis-repository";
import type { ApiResponse } from "@/shared/interfaces/http/api-response";
import type {
  CombustivelResponse,
  CriarCombustivelRequest,
  EditarCombustivelRequest,
} from "@/shared/interfaces/http/combustiveis/combustivel";

class CombustiveisRepository implements ICombustiveisRepository {
  constructor(private readonly http: AxiosInstance) {}

  async listar(): Promise<CombustivelResponse[]> {
    const { data } = await this.http.get<ApiResponse<CombustivelResponse[]>>("/combustiveis");
    return data.data;
  }

  async criar(dados: CriarCombustivelRequest): Promise<CombustivelResponse> {
    const { data } = await this.http.post<ApiResponse<CombustivelResponse>>("/combustiveis", dados);
    return data.data;
  }

  async editar(combustivelId: string, dados: EditarCombustivelRequest): Promise<CombustivelResponse> {
    const { data } = await this.http.patch<ApiResponse<CombustivelResponse>>(`/combustiveis/${combustivelId}`, dados);
    return data.data;
  }
}

/**
 * EXPORTS
 */
export { CombustiveisRepository };
