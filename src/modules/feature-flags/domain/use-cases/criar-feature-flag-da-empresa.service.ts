/**
 * IMPORTS
 */
import type { IFeatureFlagsRepository } from "@/modules/feature-flags/domain/repositories/feature-flags-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { FeatureFlagDaEmpresaResponse } from "@/shared/interfaces/http/feature-flags/feature-flag-da-empresa";

type CriarFeatureFlagDaEmpresaParams = {
  nome: string;
  chave: string;
  descricao: string;
  /** Usuários dos motoristas que já recebem a funcionalidade. */
  usuarioIds: string[];
  /** Só o admin (sem empresa na sessão) informa; o gestor usa a própria. */
  empresaId?: string;
};

/**
 * Cria a funcionalidade só para a empresa, ligada para os motoristas escolhidos e desligada para os
 * demais. Chave repetida responde 409 com a mensagem do backend.
 */
class CriarFeatureFlagDaEmpresaService {
  constructor(private readonly featureFlagsRepository: IFeatureFlagsRepository) {}

  async execute({
    nome,
    chave,
    descricao,
    usuarioIds,
    empresaId,
  }: CriarFeatureFlagDaEmpresaParams): Promise<FeatureFlagDaEmpresaResponse> {
    try {
      const dados = { nome: nome.trim(), chave: chave.trim(), descricao: descricao.trim() || null, usuarioIds };
      return await this.featureFlagsRepository.criarNaEmpresa(empresaId ? { ...dados, empresaId } : dados);
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export type { CriarFeatureFlagDaEmpresaParams };
export { CriarFeatureFlagDaEmpresaService };
