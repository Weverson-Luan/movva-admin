/**
 * IMPORTS
 */
import type { AxiosInstance } from "axios";
import type { ITiposManutencaoRepository } from "@/modules/tipos-manutencao/domain/repositories/tipos-manutencao-repository";
import type { ApiResponse } from "@/shared/interfaces/http/api-response";
import type {
  CriarTipoManutencaoRequest,
  DefinirTipoManutencaoDaEmpresaRequest,
  ListarTiposManutencaoDaEmpresaRequest,
  TipoManutencaoDaEmpresaResponse,
} from "@/shared/interfaces/http/tipos-manutencao/tipo-manutencao-da-empresa";

class TiposManutencaoRepository implements ITiposManutencaoRepository {
  constructor(private readonly http: AxiosInstance) {}

  async listarDaEmpresa(params: ListarTiposManutencaoDaEmpresaRequest): Promise<TipoManutencaoDaEmpresaResponse[]> {
    const { data } = await this.http.get<ApiResponse<TipoManutencaoDaEmpresaResponse[]>>("/tipos-manutencao/empresa", {
      params,
    });
    return data.data;
  }

  async definirNaEmpresa(
    tipoManutencaoId: string,
    dados: DefinirTipoManutencaoDaEmpresaRequest,
  ): Promise<TipoManutencaoDaEmpresaResponse> {
    const { data } = await this.http.patch<ApiResponse<TipoManutencaoDaEmpresaResponse>>(
      `/tipos-manutencao/${tipoManutencaoId}/empresa`,
      dados,
    );
    return data.data;
  }

  async criar(dados: CriarTipoManutencaoRequest): Promise<TipoManutencaoDaEmpresaResponse> {
    const { data } = await this.http.post<ApiResponse<TipoManutencaoDaEmpresaResponse>>("/tipos-manutencao", dados);
    return data.data;
  }
}

/**
 * EXPORTS
 */
export { TiposManutencaoRepository };
