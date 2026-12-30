/**
 * IMPORTS
 */
import type { AxiosInstance } from "axios";
import type { ITiposAtividadesRepository } from "@/modules/tipos-atividades/domain/repositories/tipos-atividades-repository";
import type { ApiResponse } from "@/shared/interfaces/http/api-response";
import type {
  CriarTipoAtividadeRequest,
  EditarTipoAtividadeRequest,
  TipoAtividadeDetalheResponse,
} from "@/shared/interfaces/http/tipos-atividades/tipo-atividade";
import type {
  DefinirTipoAtividadeDaEmpresaRequest,
  ListarTiposAtividadesDaEmpresaRequest,
  TipoAtividadeDaEmpresaResponse,
} from "@/shared/interfaces/http/tipos-atividades/tipo-atividade-da-empresa";

class TiposAtividadesRepository implements ITiposAtividadesRepository {
  constructor(private readonly http: AxiosInstance) {}

  async listarDaEmpresa(params: ListarTiposAtividadesDaEmpresaRequest): Promise<TipoAtividadeDaEmpresaResponse[]> {
    const { data } = await this.http.get<ApiResponse<TipoAtividadeDaEmpresaResponse[]>>("/tipos-atividades/empresa", {
      params,
    });
    return data.data;
  }

  async definirNaEmpresa(
    tipoAtividadeId: string,
    dados: DefinirTipoAtividadeDaEmpresaRequest,
  ): Promise<TipoAtividadeDaEmpresaResponse> {
    const { data } = await this.http.patch<ApiResponse<TipoAtividadeDaEmpresaResponse>>(
      `/tipos-atividades/${tipoAtividadeId}/empresa`,
      dados,
    );
    return data.data;
  }

  async criar(dados: CriarTipoAtividadeRequest): Promise<TipoAtividadeDetalheResponse> {
    const { data } = await this.http.post<ApiResponse<TipoAtividadeDetalheResponse>>("/tipos-atividades", dados);
    return data.data;
  }

  async buscarPorId(tipoAtividadeId: string): Promise<TipoAtividadeDetalheResponse> {
    const { data } = await this.http.get<ApiResponse<TipoAtividadeDetalheResponse>>(
      `/tipos-atividades/${tipoAtividadeId}`,
    );
    return data.data;
  }

  async editar(tipoAtividadeId: string, dados: EditarTipoAtividadeRequest): Promise<TipoAtividadeDetalheResponse> {
    const { data } = await this.http.patch<ApiResponse<TipoAtividadeDetalheResponse>>(
      `/tipos-atividades/${tipoAtividadeId}`,
      dados,
    );
    return data.data;
  }
}

/**
 * EXPORTS
 */
export { TiposAtividadesRepository };
