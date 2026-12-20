/**
 * IMPORTS
 */

/** Envelope de sucesso do backend: o conteúdo da rota vem em `data`. */
type ApiResponse<T> = {
  message: string;
  statusCode: number;
  data: T;
};

/** Lista paginada do backend: os itens da página e o total de todas elas. */
type PaginaResponse<T> = {
  itens: T[];
  /** Total de itens, somando todas as páginas. */
  total: number;
  pagina: number;
  limite: number;
  totalPaginas: number;
};

/** Query de lista paginada: a página (a partir de 1) e quantos itens por página. */
type PaginacaoRequest = {
  pagina: number;
  limite: number;
};

/**
 * EXPORTS
 */
export type { ApiResponse, PaginacaoRequest, PaginaResponse };
