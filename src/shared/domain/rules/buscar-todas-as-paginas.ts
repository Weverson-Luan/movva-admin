/**
 * IMPORTS
 */
import type { PaginacaoRequest, PaginaResponse } from "@/shared/interfaces/http/api-response";

/** Maior página que o backend aceita. */
const LIMITE_POR_PAGINA = 100;

/** Junta todas as páginas de uma listagem, para escolher um item num seletor sem faltar nenhum. */
const buscarTodasAsPaginas = async <T>(
  buscarPagina: (paginacao: PaginacaoRequest) => Promise<PaginaResponse<T>>,
): Promise<T[]> => {
  const primeira = await buscarPagina({ pagina: 1, limite: LIMITE_POR_PAGINA });
  const itens = [...primeira.itens];
  for (let pagina = 2; pagina <= primeira.totalPaginas; pagina += 1) {
    itens.push(...(await buscarPagina({ pagina, limite: LIMITE_POR_PAGINA })).itens);
  }
  return itens;
};

/**
 * EXPORTS
 */
export { buscarTodasAsPaginas };
