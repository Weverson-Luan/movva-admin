/**
 * IMPORTS
 */
import type { INotificacoesRepository } from "@/modules/notificacoes/domain/repositories/notificacoes-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { NotificacaoEnviadaResponse } from "@/shared/interfaces/http/notificacoes/notificacao";

type ReenviarNotificacaoParams = {
  notificacaoId: string;
  motoristaIds: string[];
};

/** Manda a mesma notificação, com os mesmos anexos, a quem ficou de fora. */
class ReenviarNotificacaoService {
  constructor(private readonly notificacoesRepository: INotificacoesRepository) {}

  async execute({ notificacaoId, motoristaIds }: ReenviarNotificacaoParams): Promise<NotificacaoEnviadaResponse> {
    try {
      return await this.notificacoesRepository.reenviar(notificacaoId, { motoristaIds });
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export type { ReenviarNotificacaoParams };
export { ReenviarNotificacaoService };
