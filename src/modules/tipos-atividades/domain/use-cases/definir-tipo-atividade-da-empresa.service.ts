/**
 * IMPORTS
 */
import type { ITiposAtividadesRepository } from "@/modules/tipos-atividades/domain/repositories/tipos-atividades-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { TipoAtividadeDaEmpresaResponse } from "@/shared/interfaces/http/tipos-atividades/tipo-atividade-da-empresa";

type DefinirTipoAtividadeDaEmpresaParams = {
  tipoAtividadeId: string;
  ativo: boolean;
  /** Só o admin (sem empresa na sessão) informa; o gestor usa a própria. */
  empresaId?: string;
};

/** Liga ou desliga o tipo de atividade na empresa: desligado, o motorista não o marca mais. */
class DefinirTipoAtividadeDaEmpresaService {
  constructor(private readonly tiposAtividadesRepository: ITiposAtividadesRepository) {}

  async execute({
    tipoAtividadeId,
    ativo,
    empresaId,
  }: DefinirTipoAtividadeDaEmpresaParams): Promise<TipoAtividadeDaEmpresaResponse> {
    try {
      return await this.tiposAtividadesRepository.definirNaEmpresa(
        tipoAtividadeId,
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
export type { DefinirTipoAtividadeDaEmpresaParams };
export { DefinirTipoAtividadeDaEmpresaService };
