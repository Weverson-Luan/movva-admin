/**
 * IMPORTS
 */
import type {
  CombustivelResponse,
  CriarCombustivelRequest,
  EditarCombustivelRequest,
} from "@/shared/interfaces/http/combustiveis/combustivel";

interface ICombustiveisRepository {
  /** Todos os combustíveis (ativos e inativos), por nome. */
  listar(): Promise<CombustivelResponse[]>;
  /** Cria um combustível (vale para todas as empresas). */
  criar(dados: CriarCombustivelRequest): Promise<CombustivelResponse>;
  /** Altera o combustível (inclusive `ativo`). */
  editar(combustivelId: string, dados: EditarCombustivelRequest): Promise<CombustivelResponse>;
}

/**
 * EXPORTS
 */
export type { ICombustiveisRepository };
