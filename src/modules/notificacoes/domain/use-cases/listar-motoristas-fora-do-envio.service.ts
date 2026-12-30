/**
 * IMPORTS
 */
import type { INotificacoesRepository } from "@/modules/notificacoes/domain/repositories/notificacoes-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { MotoristaForaDoEnvioResponse } from "@/shared/interfaces/http/notificacoes/notificacao";

/** Motoristas ativos que ficaram sem a notificação (cadastrados depois, não escolhidos ou afastados). */
class ListarMotoristasForaDoEnvioService {
  constructor(private readonly notificacoesRepository: INotificacoesRepository) {}

  async execute(notificacaoId: string): Promise<MotoristaForaDoEnvioResponse[]> {
    try {
      const { itens } = await this.notificacoesRepository.listarMotoristasForaDoEnvio(notificacaoId);
      return itens;
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export { ListarMotoristasForaDoEnvioService };
