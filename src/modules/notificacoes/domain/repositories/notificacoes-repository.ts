/**
 * IMPORTS
 */
import type { PaginaResponse } from "@/shared/interfaces/http/api-response";
import type {
  EnviarNotificacaoRequest,
  ListarNotificacoesRequest,
  MotoristasForaDoEnvioResponse,
  NotificacaoDaEmpresaResponse,
  NotificacaoDetalhadaResponse,
  NotificacaoEnviadaResponse,
  ReenviarNotificacaoRequest,
} from "@/shared/interfaces/http/notificacoes/notificacao";

interface INotificacoesRepository {
  /** Uma linha por motorista, da mais recente para a mais antiga. */
  listar(params: ListarNotificacoesRequest): Promise<PaginaResponse<NotificacaoDaEmpresaResponse>>;
  /** Uma notificação, com os anexos, quem recebeu e a foto da ciência. */
  buscarPorId(notificacaoId: string): Promise<NotificacaoDetalhadaResponse>;
  /** Envia a todos ou aos escolhidos, com os arquivos, numa chamada só: ou todos recebem, ou ninguém. */
  enviar(dados: EnviarNotificacaoRequest): Promise<NotificacaoEnviadaResponse>;
  /** Motoristas ativos que ficaram sem a notificação. */
  listarMotoristasForaDoEnvio(notificacaoId: string): Promise<MotoristasForaDoEnvioResponse>;
  /** Manda a mesma notificação a quem ficou de fora; quem já recebeu responde 422. */
  reenviar(notificacaoId: string, dados: ReenviarNotificacaoRequest): Promise<NotificacaoEnviadaResponse>;
}

/**
 * EXPORTS
 */
export type { INotificacoesRepository };
