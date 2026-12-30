/**
 * IMPORTS
 */
import type { AxiosInstance } from "axios";
import type { IFeatureFlagsRepository } from "@/modules/feature-flags/domain/repositories/feature-flags-repository";
import type { ApiResponse } from "@/shared/interfaces/http/api-response";
import type {
  CriarFeatureFlagDaEmpresaRequest,
  DefinirFeatureFlagDaEmpresaRequest,
  EditarFeatureFlagDaEmpresaRequest,
  FeatureFlagDaEmpresaResponse,
  ListarFeatureFlagsDaEmpresaRequest,
} from "@/shared/interfaces/http/feature-flags/feature-flag-da-empresa";
import type {
  DefinirFeatureFlagDoMotoristaRequest,
  MotoristasDaFeatureFlagResponse,
} from "@/shared/interfaces/http/feature-flags/motoristas-da-feature-flag";
import type {
  DefinirSenhaSuporteRequest,
  SenhaSuporteResponse,
} from "@/shared/interfaces/http/feature-flags/senha-suporte";

class FeatureFlagsRepository implements IFeatureFlagsRepository {
  constructor(private readonly http: AxiosInstance) {}

  async listarDaEmpresa(params: ListarFeatureFlagsDaEmpresaRequest): Promise<FeatureFlagDaEmpresaResponse[]> {
    const { data } = await this.http.get<ApiResponse<FeatureFlagDaEmpresaResponse[]>>("/feature-flags/empresa", {
      params,
    });
    return data.data;
  }

  async criarNaEmpresa(dados: CriarFeatureFlagDaEmpresaRequest): Promise<FeatureFlagDaEmpresaResponse> {
    const { data } = await this.http.post<ApiResponse<FeatureFlagDaEmpresaResponse>>("/feature-flags/empresa", dados);
    return data.data;
  }

  async editarNaEmpresa(
    featureFlagId: string,
    dados: EditarFeatureFlagDaEmpresaRequest,
  ): Promise<FeatureFlagDaEmpresaResponse> {
    const { data } = await this.http.patch<ApiResponse<FeatureFlagDaEmpresaResponse>>(
      `/feature-flags/empresa/${featureFlagId}`,
      dados,
    );
    return data.data;
  }

  async definirNaEmpresa(
    featureFlagId: string,
    dados: DefinirFeatureFlagDaEmpresaRequest,
  ): Promise<FeatureFlagDaEmpresaResponse> {
    const { data } = await this.http.patch<ApiResponse<FeatureFlagDaEmpresaResponse>>(
      `/feature-flags/${featureFlagId}/empresa`,
      dados,
    );
    return data.data;
  }

  async listarMotoristas(
    featureFlagId: string,
    params: ListarFeatureFlagsDaEmpresaRequest,
  ): Promise<MotoristasDaFeatureFlagResponse> {
    const { data } = await this.http.get<ApiResponse<MotoristasDaFeatureFlagResponse>>(
      `/feature-flags/${featureFlagId}/motoristas`,
      { params },
    );
    return data.data;
  }

  async definirNoMotorista(
    featureFlagId: string,
    usuarioId: string,
    dados: DefinirFeatureFlagDoMotoristaRequest,
  ): Promise<void> {
    await this.http.put(`/feature-flags/${featureFlagId}/usuarios/${usuarioId}`, dados);
  }

  async removerDoMotorista(featureFlagId: string, usuarioId: string): Promise<void> {
    await this.http.delete(`/feature-flags/${featureFlagId}/usuarios/${usuarioId}`);
  }

  async buscarSenhaSuporte(params: ListarFeatureFlagsDaEmpresaRequest): Promise<SenhaSuporteResponse> {
    const { data } = await this.http.get<ApiResponse<SenhaSuporteResponse>>("/feature-flags/empresa/senha-suporte", {
      params,
    });
    return data.data;
  }

  async definirSenhaSuporte(dados: DefinirSenhaSuporteRequest): Promise<SenhaSuporteResponse> {
    const { data } = await this.http.put<ApiResponse<SenhaSuporteResponse>>(
      "/feature-flags/empresa/senha-suporte",
      dados,
    );
    return data.data;
  }
}

/**
 * EXPORTS
 */
export { FeatureFlagsRepository };
