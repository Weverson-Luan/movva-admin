/**
 * IMPORTS
 */
import type { INotificacoesRepository } from "@/modules/notificacoes/domain/repositories/notificacoes-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { NotificacaoDetalhadaResponse } from "@/shared/interfaces/http/notificacoes/notificacao";

/** Uma notificação enviada, com os anexos, quem recebeu e a foto da ciência. */
class BuscarNotificacaoService {
  constructor(private readonly notificacoesRepository: INotificacoesRepository) {}

  async execute(notificacaoId: string): Promise<NotificacaoDetalhadaResponse> {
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
