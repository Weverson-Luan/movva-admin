/**
 * IMPORTS
 */
import type { IHistoricoMotoristaRepository } from "@/modules/motoristas/domain/repositories/historico-motorista-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { PaginacaoRequest, PaginaResponse } from "@/shared/interfaces/http/api-response";
import type { ManutencaoResponse } from "@/shared/interfaces/http/manutencoes/manutencao";

/** Uma página das manutenções que o motorista lançou (a manutenção é ligada ao login dele). */
class ListarManutencoesDoMotoristaService {
  constructor(private readonly historicoRepository: IHistoricoMotoristaRepository) {}

  async execute(usuarioId: string, paginacao: PaginacaoRequest): Promise<PaginaResponse<ManutencaoResponse>> {
    try {
      return await this.historicoRepository.listarManutencoes({ lancadoPorId: usuarioId, ...paginacao });
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export { ListarManutencoesDoMotoristaService };
