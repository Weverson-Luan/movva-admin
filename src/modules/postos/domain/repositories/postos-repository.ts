/**
 * IMPORTS
 */
import type { PaginaResponse } from "@/shared/interfaces/http/api-response";
import type {
  CriarPostoRequest,
  EditarPostoRequest,
  ListarPostosRequest,
  PostoResponse,
} from "@/shared/interfaces/http/postos/posto";

interface IPostosRepository {
  /** Uma página de postos (todas as empresas). */
  listar(params: ListarPostosRequest): Promise<PaginaResponse<PostoResponse>>;
  buscarPorId(postoId: string): Promise<PostoResponse>;
  criar(dados: CriarPostoRequest): Promise<PostoResponse>;
  /** Altera o posto (inclusive `ativo` e o endereço vinculado). */
  editar(postoId: string, dados: EditarPostoRequest): Promise<PostoResponse>;
}

/**
 * EXPORTS
 */
export type { IPostosRepository };
