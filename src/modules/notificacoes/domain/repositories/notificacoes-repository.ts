/**
 * IMPORTS
 */
import type { PaginaResponse } from "@/shared/interfaces/http/api-response";
import type {
  EnviarNotificacaoRequest,
  ListarNotificacoesRequest,
  NotificacaoDaEmpresaResponse,
  NotificacaoEnviadaResponse,
} from "@/shared/interfaces/http/notificacoes/notificacao";

interface INotificacoesRepository {
  /** Uma linha por motorista, da mais recente para a mais antiga. */
  listar(params: ListarNotificacoesRequest): Promise<PaginaResponse<NotificacaoDaEmpresaResponse>>;
  /** Uma notificação, com os anexos e quem recebeu. */
  buscarPorId(notificacaoId: string): Promise<NotificacaoDaEmpresaResponse>;
  /** Envia a todos ou aos escolhidos, com os arquivos, numa chamada só: ou todos recebem, ou ninguém. */
  enviar(dados: EnviarNotificacaoRequest): Promise<NotificacaoEnviadaResponse>;
}

/**
 * EXPORTS
 */
export type { INotificacoesRepository };
