/**
 * IMPORTS
 */
import type { IHistoricoMotoristaRepository } from "@/modules/motoristas/domain/repositories/historico-motorista-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { AvaliarManutencaoRequest, ManutencaoResponse } from "@/shared/interfaces/http/manutencoes/manutencao";

type AvaliarManutencaoParams = AvaliarManutencaoRequest & {
  manutencaoId: string;
};

/** O gestor aprova ou reprova a manutenção; o motivo só vai na reprovação, sem espaços nas pontas. */
class AvaliarManutencaoService {
  constructor(private readonly historicoRepository: IHistoricoMotoristaRepository) {}

  async execute({ manutencaoId, aprovada, motivoReprovacao }: AvaliarManutencaoParams): Promise<ManutencaoResponse> {
    try {
      return await this.historicoRepository.avaliarManutencao(
        manutencaoId,
        aprovada ? { aprovada } : { aprovada, motivoReprovacao: motivoReprovacao?.trim() },
      );
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export type { AvaliarManutencaoParams };
export { AvaliarManutencaoService };
