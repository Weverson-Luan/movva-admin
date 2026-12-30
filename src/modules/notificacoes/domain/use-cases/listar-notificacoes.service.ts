/**
 * IMPORTS
 */
import type { INotificacoesRepository } from "@/modules/notificacoes/domain/repositories/notificacoes-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { PaginaResponse } from "@/shared/interfaces/http/api-response";
import type {
  ListarNotificacoesRequest,
  NotificacaoDaEmpresaResponse,
} from "@/shared/interfaces/http/notificacoes/notificacao";

/** Uma página das notificações enviadas aos motoristas da empresa. */
class ListarNotificacoesService {
  constructor(private readonly notificacoesRepository: INotificacoesRepository) {}

  async execute(params: ListarNotificacoesRequest): Promise<PaginaResponse<NotificacaoDaEmpresaResponse>> {
    try {
      return await this.notificacoesRepository.listar(params);
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export { ListarNotificacoesService };
