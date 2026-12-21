/**
 * IMPORTS
 */
import type { ITiposManutencaoRepository } from "@/modules/tipos-manutencao/domain/repositories/tipos-manutencao-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { TipoManutencaoDaEmpresaResponse } from "@/shared/interfaces/http/tipos-manutencao/tipo-manutencao-da-empresa";

/** Os tipos de manutenção da empresa (a do gestor, ou a informada pelo admin). */
class ListarTiposManutencaoDaEmpresaService {
  constructor(private readonly tiposManutencaoRepository: ITiposManutencaoRepository) {}

  async execute(empresaId?: string): Promise<TipoManutencaoDaEmpresaResponse[]> {
    try {
      return await this.tiposManutencaoRepository.listarDaEmpresa(empresaId ? { empresaId } : {});
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export { ListarTiposManutencaoDaEmpresaService };
