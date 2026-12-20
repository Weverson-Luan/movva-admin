/**
 * IMPORTS
 */
import type { ITiposAtividadesRepository } from "@/modules/tipos-atividades/domain/repositories/tipos-atividades-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { TipoAtividadeDaEmpresaResponse } from "@/shared/interfaces/http/tipos-atividades/tipo-atividade-da-empresa";

/** Os tipos de atividade da empresa (a do gestor, ou a informada pelo admin), na ordem do app. */
class ListarTiposAtividadesDaEmpresaService {
  constructor(private readonly tiposAtividadesRepository: ITiposAtividadesRepository) {}

  async execute(empresaId?: string): Promise<TipoAtividadeDaEmpresaResponse[]> {
    try {
      return await this.tiposAtividadesRepository.listarDaEmpresa(empresaId ? { empresaId } : {});
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export { ListarTiposAtividadesDaEmpresaService };
