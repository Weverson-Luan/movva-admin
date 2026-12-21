/**
 * IMPORTS
 */
import type { AxiosInstance } from "axios";
import type { IFornecedoresRepository } from "@/modules/fornecedores/domain/repositories/fornecedores-repository";
import type { ApiResponse, PaginaResponse } from "@/shared/interfaces/http/api-response";
import type {
  CriarFornecedorRequest,
  EditarFornecedorRequest,
  FornecedorResponse,
  ListarFornecedoresDaEmpresaRequest,
} from "@/shared/interfaces/http/fornecedores/fornecedor";

class FornecedoresRepository implements IFornecedoresRepository {
  constructor(private readonly http: AxiosInstance) {}

  async listarDaEmpresa(params: ListarFornecedoresDaEmpresaRequest): Promise<PaginaResponse<FornecedorResponse>> {
    const { data } = await this.http.get<ApiResponse<PaginaResponse<FornecedorResponse>>>("/fornecedores/empresa", {
      params,
    });
    return data.data;
  }

  async buscarPorId(fornecedorId: string): Promise<FornecedorResponse> {
    const { data } = await this.http.get<ApiResponse<FornecedorResponse>>(`/fornecedores/${fornecedorId}`);
    return data.data;
  }

  async criar(dados: CriarFornecedorRequest): Promise<FornecedorResponse> {
    const { data } = await this.http.post<ApiResponse<FornecedorResponse>>("/fornecedores", dados);
    return data.data;
  }

  async editar(fornecedorId: string, dados: EditarFornecedorRequest): Promise<FornecedorResponse> {
    const { data } = await this.http.patch<ApiResponse<FornecedorResponse>>(`/fornecedores/${fornecedorId}`, dados);
    return data.data;
  }
}

/**
 * EXPORTS
 */
export { FornecedoresRepository };
