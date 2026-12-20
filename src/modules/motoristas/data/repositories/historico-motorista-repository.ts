/**
 * IMPORTS
 */
import type { AxiosInstance } from "axios";
import type { IHistoricoMotoristaRepository } from "@/modules/motoristas/domain/repositories/historico-motorista-repository";
import type {
  AbastecimentosPaginadosResponse,
  ListarAbastecimentosRequest,
} from "@/shared/interfaces/http/abastecimentos/abastecimento";
import type { ApiResponse } from "@/shared/interfaces/http/api-response";
import type {
  AtividadesPaginadasResponse,
  ListarAtividadesRequest,
  TipoAtividadeResponse,
} from "@/shared/interfaces/http/atividades/atividade";
import type {
  AssinaturasJornadaResponse,
  ListarAssinaturasRequest,
} from "@/shared/interfaces/http/jornadas/assinatura-jornada";
import type {
  AvaliarManutencaoRequest,
  ListarManutencoesRequest,
  ManutencaoResponse,
  ManutencoesPaginadasResponse,
} from "@/shared/interfaces/http/manutencoes/manutencao";

class HistoricoMotoristaRepository implements IHistoricoMotoristaRepository {
  constructor(private readonly http: AxiosInstance) {}

  async listarAtividades(params: ListarAtividadesRequest): Promise<AtividadesPaginadasResponse> {
    const { data } = await this.http.get<ApiResponse<AtividadesPaginadasResponse>>("/atividades", { params });
    return data.data;
  }

  async listarTiposAtividades(): Promise<TipoAtividadeResponse[]> {
    const { data } = await this.http.get<ApiResponse<TipoAtividadeResponse[]>>("/tipos-atividades");
    return data.data;
  }

  async listarAssinaturas(params: ListarAssinaturasRequest): Promise<AssinaturasJornadaResponse> {
    const { data } = await this.http.get<ApiResponse<AssinaturasJornadaResponse>>("/jornadas/assinaturas", { params });
    return data.data;
  }

  async listarAbastecimentos(params: ListarAbastecimentosRequest): Promise<AbastecimentosPaginadosResponse> {
    const { data } = await this.http.get<ApiResponse<AbastecimentosPaginadosResponse>>("/abastecimentos", { params });
    return data.data;
  }

  async listarManutencoes(params: ListarManutencoesRequest): Promise<ManutencoesPaginadasResponse> {
    const { data } = await this.http.get<ApiResponse<ManutencoesPaginadasResponse>>("/manutencoes", { params });
    return data.data;
  }

  async avaliarManutencao(manutencaoId: string, dados: AvaliarManutencaoRequest): Promise<ManutencaoResponse> {
    const { data } = await this.http.patch<ApiResponse<ManutencaoResponse>>(
      `/manutencoes/${manutencaoId}/avaliar`,
      dados,
    );
    return data.data;
  }
}

/**
 * EXPORTS
 */
export { HistoricoMotoristaRepository };
