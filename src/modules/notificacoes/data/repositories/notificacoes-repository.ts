/**
 * IMPORTS
 */
import type { AxiosInstance } from "axios";
import type { INotificacoesRepository } from "@/modules/notificacoes/domain/repositories/notificacoes-repository";
import type { ApiResponse, PaginaResponse } from "@/shared/interfaces/http/api-response";
import type {
  EnviarNotificacaoRequest,
  ListarNotificacoesRequest,
  MotoristasForaDoEnvioResponse,
  NotificacaoDaEmpresaResponse,
  NotificacaoDetalhadaResponse,
  NotificacaoEnviadaResponse,
  ReenviarNotificacaoRequest,
} from "@/shared/interfaces/http/notificacoes/notificacao";

/**
 * São até 5 arquivos de 25 MB. Folgado de propósito: desistir antes da API responder faria o gestor
 * enviar de novo, e os motoristas receberiam a notificação duas vezes.
 */
const TEMPO_DO_ENVIO_MS = 10 * 60_000;

class NotificacoesRepository implements INotificacoesRepository {
  constructor(private readonly http: AxiosInstance) {}

  async listar(params: ListarNotificacoesRequest): Promise<PaginaResponse<NotificacaoDaEmpresaResponse>> {
    const { data } = await this.http.get<ApiResponse<PaginaResponse<NotificacaoDaEmpresaResponse>>>("/notificacoes", {
      params,
    });
    return data.data;
  }

  async buscarPorId(notificacaoId: string): Promise<NotificacaoDetalhadaResponse> {
    const { data } = await this.http.get<ApiResponse<NotificacaoDetalhadaResponse>>(`/notificacoes/${notificacaoId}`);
    return data.data;
  }

  async enviar({ notificacao, arquivos }: EnviarNotificacaoRequest): Promise<NotificacaoEnviadaResponse> {
    const formulario = new FormData();
    formulario.append("notificacao", JSON.stringify(notificacao));
    for (const arquivo of arquivos) formulario.append("arquivos", arquivo, arquivo.name);
    const { data } = await this.http.post<ApiResponse<NotificacaoEnviadaResponse>>("/notificacoes", formulario, {
      timeout: TEMPO_DO_ENVIO_MS,
    });
    return data.data;
  }

  async listarMotoristasForaDoEnvio(notificacaoId: string): Promise<MotoristasForaDoEnvioResponse> {
    const { data } = await this.http.get<ApiResponse<MotoristasForaDoEnvioResponse>>(
      `/notificacoes/${notificacaoId}/motoristas-fora-do-envio`,
    );
    return data.data;
  }

  async reenviar(notificacaoId: string, dados: ReenviarNotificacaoRequest): Promise<NotificacaoEnviadaResponse> {
    const { data } = await this.http.post<ApiResponse<NotificacaoEnviadaResponse>>(
      `/notificacoes/${notificacaoId}/reenvio`,
      dados,
    );
    return data.data;
  }
}

/**
 * EXPORTS
 */
export { NotificacoesRepository };
