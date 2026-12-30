/**
 * IMPORTS
 */
import type { IViagensRepository } from "@/modules/viagens/domain/repositories/viagens-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";

type ExcluirDocumentoViagemParams = {
  viagemId: string;
  documentoId: string;
};

/** Tira o documento da viagem; no app ele some na próxima atualização. */
class ExcluirDocumentoViagemService {
  constructor(private readonly viagensRepository: IViagensRepository) {}

  async execute({ viagemId, documentoId }: ExcluirDocumentoViagemParams): Promise<void> {
    try {
      return await this.viagensRepository.excluirDocumento(viagemId, documentoId);
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export type { ExcluirDocumentoViagemParams };
export { ExcluirDocumentoViagemService };
