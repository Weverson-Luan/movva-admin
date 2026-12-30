/**
 * IMPORTS
 */
import type { IFeatureFlagsRepository } from "@/modules/feature-flags/domain/repositories/feature-flags-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { SenhaSuporteResponse } from "@/shared/interfaces/http/feature-flags/senha-suporte";

type DefinirSenhaSuporteParams = {
  senha: string;
  /** Só o admin (sem empresa na sessão) informa; o gestor usa a própria. */
  empresaId?: string;
};

/** Define ou troca a senha do suporte da empresa. A anterior deixa de valer na hora. */
class DefinirSenhaSuporteService {
  constructor(private readonly featureFlagsRepository: IFeatureFlagsRepository) {}

  async execute({ senha, empresaId }: DefinirSenhaSuporteParams): Promise<SenhaSuporteResponse> {
    try {
      return await this.featureFlagsRepository.definirSenhaSuporte(empresaId ? { senha, empresaId } : { senha });
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export type { DefinirSenhaSuporteParams };
export { DefinirSenhaSuporteService };
