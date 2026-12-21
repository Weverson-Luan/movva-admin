/**
 * IMPORTS
 */
import type { AxiosInstance } from "axios";
import type { IPostosRepository } from "@/modules/postos/domain/repositories/postos-repository";
import type { ApiResponse, PaginaResponse } from "@/shared/interfaces/http/api-response";
import type {
  CriarPostoRequest,
  EditarPostoRequest,
  ListarPostosRequest,
  PostoResponse,
} from "@/shared/interfaces/http/postos/posto";

class PostosRepository implements IPostosRepository {
  constructor(private readonly http: AxiosInstance) {}

  async listar(params: ListarPostosRequest): Promise<PaginaResponse<PostoResponse>> {
    const { data } = await this.http.get<ApiResponse<PaginaResponse<PostoResponse>>>("/postos", { params });
    return data.data;
  }

  async buscarPorId(postoId: string): Promise<PostoResponse> {
    const { data } = await this.http.get<ApiResponse<PostoResponse>>(`/postos/${postoId}`);
    return data.data;
  }

  async criar(dados: CriarPostoRequest): Promise<PostoResponse> {
    const { data } = await this.http.post<ApiResponse<PostoResponse>>("/postos", dados);
    return data.data;
  }

  async editar(postoId: string, dados: EditarPostoRequest): Promise<PostoResponse> {
    const { data } = await this.http.patch<ApiResponse<PostoResponse>>(`/postos/${postoId}`, dados);
    return data.data;
  }
}

/**
 * EXPORTS
 */
export { PostosRepository };
