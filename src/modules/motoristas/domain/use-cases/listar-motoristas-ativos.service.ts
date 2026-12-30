/**
 * IMPORTS
 */
import type { IMotoristasRepository } from "@/modules/motoristas/domain/repositories/motoristas-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import { buscarTodasAsPaginas } from "@/shared/domain/rules/buscar-todas-as-paginas";
import type { MotoristaResponse } from "@/shared/interfaces/http/motoristas/motorista";

/** Todos os motoristas ativos da empresa (sem afastados, de férias e desligados), por nome. */
class ListarMotoristasAtivosService {
  constructor(private readonly motoristasRepository: IMotoristasRepository) {}

  async execute(empresaId: string): Promise<MotoristaResponse[]> {
    try {
      return await buscarTodasAsPaginas((paginacao) =>
        this.motoristasRepository.listar({ ...paginacao, empresaId, situacao: "ativo" }),
      );
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export { ListarMotoristasAtivosService };
