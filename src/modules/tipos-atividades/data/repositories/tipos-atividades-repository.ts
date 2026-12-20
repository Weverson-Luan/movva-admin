/**
 * IMPORTS
 */
import type { AxiosInstance } from "axios";
import type { ITiposAtividadesRepository } from "@/modules/tipos-atividades/domain/repositories/tipos-atividades-repository";
import type { ApiResponse } from "@/shared/interfaces/http/api-response";
import type {
  CriarTipoAtividadeRequest,
  TipoAtividadeCriadoResponse,
} from "@/shared/interfaces/http/tipos-atividades/criar-tipo-atividade";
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

  async criar(dados: CriarTipoAtividadeRequest): Promise<TipoAtividadeCriadoResponse> {
    const { data } = await this.http.post<ApiResponse<TipoAtividadeCriadoResponse>>("/tipos-atividades", dados);
    return data.data;
  }
}

/**
 * EXPORTS
 */
export { TiposAtividadesRepository };
