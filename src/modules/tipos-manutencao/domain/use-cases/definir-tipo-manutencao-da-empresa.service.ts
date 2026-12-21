/**
 * IMPORTS
 */
import type { ITiposManutencaoRepository } from "@/modules/tipos-manutencao/domain/repositories/tipos-manutencao-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { TipoManutencaoDaEmpresaResponse } from "@/shared/interfaces/http/tipos-manutencao/tipo-manutencao-da-empresa";

type DefinirTipoManutencaoDaEmpresaParams = {
  tipoManutencaoId: string;
  ativo: boolean;
  /** Só o admin (sem empresa na sessão) informa; o gestor usa a própria. */
  empresaId?: string;
};

/** Liga ou desliga o tipo de manutenção na empresa: desligado, o motorista não o escolhe mais. */
class DefinirTipoManutencaoDaEmpresaService {
  constructor(private readonly tiposManutencaoRepository: ITiposManutencaoRepository) {}

  async execute({
    tipoManutencaoId,
    ativo,
    empresaId,
  }: DefinirTipoManutencaoDaEmpresaParams): Promise<TipoManutencaoDaEmpresaResponse> {
    try {
      return await this.tiposManutencaoRepository.definirNaEmpresa(
        tipoManutencaoId,
        empresaId ? { ativo, empresaId } : { ativo },
      );
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export type { DefinirTipoManutencaoDaEmpresaParams };
export { DefinirTipoManutencaoDaEmpresaService };
