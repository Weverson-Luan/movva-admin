/**
 * IMPORTS
 */
import type { IVeiculosRepository } from "@/modules/veiculos/domain/repositories/veiculos-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import { buscarTodasAsPaginas } from "@/shared/domain/rules/buscar-todas-as-paginas";
import type { VeiculoResponse } from "@/shared/interfaces/http/veiculos/veiculo";

/** Todos os veículos ativos da empresa, por placa, para escolher numa lista. */
class ListarVeiculosAtivosService {
  constructor(private readonly veiculosRepository: IVeiculosRepository) {}

  /** `empresaId` só para o admin; sem ele, a empresa do gestor logado. */
  async execute(empresaId?: string): Promise<VeiculoResponse[]> {
    try {
      return await buscarTodasAsPaginas((paginacao) =>
        this.veiculosRepository.listar({ ...paginacao, empresaId, ativo: true }),
      );
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export { ListarVeiculosAtivosService };
