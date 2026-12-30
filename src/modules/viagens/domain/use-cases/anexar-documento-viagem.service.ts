/**
 * IMPORTS
 */
import type { IViagensRepository } from "@/modules/viagens/domain/repositories/viagens-repository";
import { type DocumentoEntrada, montarDocumento } from "@/modules/viagens/domain/rules/montar-documento";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { DocumentoViagemResponse } from "@/shared/interfaces/http/viagens/viagem";

type AnexarDocumentoViagemParams = {
  viagemId: string;
  /** null = documento da viagem toda. */
  paradaId: string | null;
  documento: DocumentoEntrada;
};

/** Anexa um documento (com o PDF, se houver) a uma viagem que já existe. */
class AnexarDocumentoViagemService {
  constructor(private readonly viagensRepository: IViagensRepository) {}

  async execute({ viagemId, paradaId, documento }: AnexarDocumentoViagemParams): Promise<DocumentoViagemResponse> {
    try {
      return await this.viagensRepository.anexarDocumento(montarDocumento(viagemId, paradaId, documento));
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export type { AnexarDocumentoViagemParams };
export { AnexarDocumentoViagemService };
