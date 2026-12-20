/**
 * IMPORTS
 */
import type { IHistoricoMotoristaRepository } from "@/modules/motoristas/domain/repositories/historico-motorista-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { AbastecimentoResponse } from "@/shared/interfaces/http/abastecimentos/abastecimento";
import type { PaginacaoRequest, PaginaResponse } from "@/shared/interfaces/http/api-response";

/** Uma página dos abastecimentos do motorista, do mais recente para o mais antigo. */
class ListarAbastecimentosDoMotoristaService {
  constructor(private readonly historicoRepository: IHistoricoMotoristaRepository) {}

  async execute(motoristaId: string, paginacao: PaginacaoRequest): Promise<PaginaResponse<AbastecimentoResponse>> {
    try {
      return await this.historicoRepository.listarAbastecimentos({ motoristaId, ...paginacao });
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export { ListarAbastecimentosDoMotoristaService };
