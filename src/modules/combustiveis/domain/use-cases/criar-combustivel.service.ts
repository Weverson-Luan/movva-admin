/**
 * IMPORTS
 */
import type { ICombustiveisRepository } from "@/modules/combustiveis/domain/repositories/combustiveis-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import { gerarSlug } from "@/shared/domain/rules/gerar-slug";
import type { CombustivelResponse } from "@/shared/interfaces/http/combustiveis/combustivel";

type CriarCombustivelEntrada = {
  nome: string;
  descricao: string;
  /** Unidade de medida, ex.: "L". */
  unidade: string;
};

/**
 * Cria um combustível para todas as empresas. O identificador vem do nome; nome repetido
 * responde 409 com a mensagem do backend.
 */
class CriarCombustivelService {
  constructor(private readonly combustiveisRepository: ICombustiveisRepository) {}

  async execute(entrada: CriarCombustivelEntrada): Promise<CombustivelResponse> {
    try {
      const nome = entrada.nome.trim();
      const descricao = entrada.descricao.trim();
      return await this.combustiveisRepository.criar({
        slug: gerarSlug(nome),
        nome,
        descricao: descricao === "" ? null : descricao,
        unidade: entrada.unidade.trim(),
      });
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export type { CriarCombustivelEntrada };
export { CriarCombustivelService };
