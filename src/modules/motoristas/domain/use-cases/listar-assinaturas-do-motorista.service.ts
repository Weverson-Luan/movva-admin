/**
 * IMPORTS
 */
import type { IHistoricoMotoristaRepository } from "@/modules/motoristas/domain/repositories/historico-motorista-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { PaginacaoRequest, PaginaResponse } from "@/shared/interfaces/http/api-response";
import type { AssinaturaJornadaDoMotoristaResponse } from "@/shared/interfaces/http/jornadas/assinatura-jornada";

/** Uma página das assinaturas de jornada do motorista, da mais recente para a mais antiga. */
class ListarAssinaturasDoMotoristaService {
  constructor(private readonly historicoRepository: IHistoricoMotoristaRepository) {}

  async execute(
    motoristaId: string,
    paginacao: PaginacaoRequest,
  ): Promise<PaginaResponse<AssinaturaJornadaDoMotoristaResponse>> {
    try {
      return await this.historicoRepository.listarAssinaturas({ motoristaId, ...paginacao });
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export { ListarAssinaturasDoMotoristaService };
