/**
 * IMPORTS
 */
import type { IFeatureFlagsRepository } from "@/modules/feature-flags/domain/repositories/feature-flags-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { FeatureFlagDaEmpresaResponse } from "@/shared/interfaces/http/feature-flags/feature-flag-da-empresa";

type EditarFeatureFlagDaEmpresaParams = {
  featureFlagId: string;
  nome: string;
  /** Vazia = apaga a descrição. */
  descricao: string;
  /** Só o admin (sem empresa na sessão) informa; o gestor usa a própria. */
  empresaId?: string;
};

/** Edita o nome e a descrição de uma funcionalidade criada pela empresa. A chave não muda. */
class EditarFeatureFlagDaEmpresaService {
  constructor(private readonly featureFlagsRepository: IFeatureFlagsRepository) {}

  async execute({
    featureFlagId,
    nome,
    descricao,
    empresaId,
  }: EditarFeatureFlagDaEmpresaParams): Promise<FeatureFlagDaEmpresaResponse> {
    try {
      const dados = { nome: nome.trim(), descricao: descricao.trim() || null };
      return await this.featureFlagsRepository.editarNaEmpresa(
        featureFlagId,
        empresaId ? { ...dados, empresaId } : dados,
      );
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export type { EditarFeatureFlagDaEmpresaParams };
export { EditarFeatureFlagDaEmpresaService };
