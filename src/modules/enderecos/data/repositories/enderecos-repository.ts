/**
 * IMPORTS
 */
import type { AxiosInstance } from "axios";
import type { IEnderecosRepository } from "@/modules/enderecos/domain/repositories/enderecos-repository";
import type { ApiResponse } from "@/shared/interfaces/http/api-response";
import type {
  CriarEnderecoRequest,
  EditarEnderecoRequest,
  EnderecoResponse,
} from "@/shared/interfaces/http/enderecos/endereco";

class EnderecosRepository implements IEnderecosRepository {
  constructor(private readonly http: AxiosInstance) {}

  async criar(dados: CriarEnderecoRequest): Promise<EnderecoResponse> {
    const { data } = await this.http.post<ApiResponse<EnderecoResponse>>("/enderecos", dados);
    return data.data;
  }

  async editar(enderecoId: string, dados: EditarEnderecoRequest): Promise<EnderecoResponse> {
    const { data } = await this.http.patch<ApiResponse<EnderecoResponse>>(`/enderecos/${enderecoId}`, dados);
    return data.data;
  }
}

/**
 * EXPORTS
 */
export { EnderecosRepository };
