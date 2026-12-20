/**
 * IMPORTS
 */
import type { AxiosInstance } from "axios";
import type { IMotoristasRepository } from "@/modules/motoristas/domain/repositories/motoristas-repository";
import type { ApiResponse } from "@/shared/interfaces/http/api-response";
import type {
  AtualizarFotoMotoristaRequest,
  CadastrarMotoristaRequest,
  EditarCadastroMotoristaRequest,
  ListarMotoristasRequest,
  MotoristaDetalhesResponse,
  MotoristaResponse,
  MotoristasPaginadosResponse,
} from "@/shared/interfaces/http/motoristas/motorista";

class MotoristasRepository implements IMotoristasRepository {
  constructor(private readonly http: AxiosInstance) {}

  async listar(params: ListarMotoristasRequest): Promise<MotoristasPaginadosResponse> {
    const { data } = await this.http.get<ApiResponse<MotoristasPaginadosResponse>>("/motoristas", { params });
    return data.data;
  }

  async cadastrar(dados: CadastrarMotoristaRequest): Promise<MotoristaResponse> {
    const { data } = await this.http.post<ApiResponse<MotoristaResponse>>("/motoristas/cadastro", dados);
    return data.data;
  }

  async buscarDetalhes(motoristaId: string): Promise<MotoristaDetalhesResponse> {
    const { data } = await this.http.get<ApiResponse<MotoristaDetalhesResponse>>(`/motoristas/${motoristaId}/detalhes`);
    return data.data;
  }

  async atualizarFoto({ motoristaId, foto }: AtualizarFotoMotoristaRequest): Promise<MotoristaDetalhesResponse> {
    const formulario = new FormData();
    formulario.append("foto", foto, "foto-perfil.jpg");
    const { data } = await this.http.put<ApiResponse<MotoristaDetalhesResponse>>(
      `/motoristas/${motoristaId}/foto`,
      formulario,
    );
    return data.data;
  }

  async editarCadastro({ motoristaId, dados }: EditarCadastroMotoristaRequest): Promise<MotoristaDetalhesResponse> {
    const { data } = await this.http.patch<ApiResponse<MotoristaDetalhesResponse>>(
      `/motoristas/${motoristaId}/cadastro`,
      dados,
    );
    return data.data;
  }
}

/**
 * EXPORTS
 */
export { MotoristasRepository };
