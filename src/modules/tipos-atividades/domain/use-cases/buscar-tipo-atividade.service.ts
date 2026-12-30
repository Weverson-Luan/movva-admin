/**
 * IMPORTS
 */
import type { ITiposAtividadesRepository } from "@/modules/tipos-atividades/domain/repositories/tipos-atividades-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { TipoAtividadeDetalheResponse } from "@/shared/interfaces/http/tipos-atividades/tipo-atividade";

/** Um tipo de atividade completo (para a edição). */
class BuscarTipoAtividadeService {
  constructor(private readonly tiposAtividadesRepository: ITiposAtividadesRepository) {}

  async execute(tipoAtividadeId: string): Promise<TipoAtividadeDetalheResponse> {
    try {
      return await this.tiposAtividadesRepository.buscarPorId(tipoAtividadeId);
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export { BuscarTipoAtividadeService };
