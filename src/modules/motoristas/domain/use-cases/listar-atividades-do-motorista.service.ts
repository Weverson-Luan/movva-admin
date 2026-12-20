/**
 * IMPORTS
 */
import type { IHistoricoMotoristaRepository } from "@/modules/motoristas/domain/repositories/historico-motorista-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { PaginacaoRequest, PaginaResponse } from "@/shared/interfaces/http/api-response";
import type { AtividadeResponse, TipoAtividadeResponse } from "@/shared/interfaces/http/atividades/atividade";

/** Atividade com o tipo do catálogo; null = tipo que não veio no catálogo. */
type AtividadeDoMotorista = AtividadeResponse & { tipoAtividade: TipoAtividadeResponse | null };

/** Uma página das atividades do motorista, já com o nome do tipo (o contrato só traz o id). */
class ListarAtividadesDoMotoristaService {
  constructor(private readonly historicoRepository: IHistoricoMotoristaRepository) {}

  async execute(motoristaId: string, paginacao: PaginacaoRequest): Promise<PaginaResponse<AtividadeDoMotorista>> {
    try {
      const [atividades, tipos] = await Promise.all([
        this.historicoRepository.listarAtividades({ motoristaId, ...paginacao }),
        this.historicoRepository.listarTiposAtividades(),
      ]);
      const tipoPorId = new Map(tipos.map((tipo) => [tipo.id, tipo]));
      return {
        ...atividades,
        itens: atividades.itens.map((atividade) => ({
          ...atividade,
          tipoAtividade: tipoPorId.get(atividade.tipoAtividadeId) ?? null,
        })),
      };
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export type { AtividadeDoMotorista };
export { ListarAtividadesDoMotoristaService };
