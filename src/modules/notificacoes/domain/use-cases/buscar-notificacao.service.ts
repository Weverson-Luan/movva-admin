/**
 * IMPORTS
 */
import type { INotificacoesRepository } from "@/modules/notificacoes/domain/repositories/notificacoes-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { NotificacaoDaEmpresaResponse } from "@/shared/interfaces/http/notificacoes/notificacao";

/** Uma notificação enviada, com os anexos e quem recebeu. */
class BuscarNotificacaoService {
  constructor(private readonly notificacoesRepository: INotificacoesRepository) {}

  async execute(notificacaoId: string): Promise<NotificacaoDaEmpresaResponse> {
    try {
      return await this.notificacoesRepository.buscarPorId(notificacaoId);
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export { BuscarNotificacaoService };
