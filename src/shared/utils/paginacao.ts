/**
 * IMPORTS
 */

/** Entre dois números de página não vizinhos, um "…". */
type ItemDaPaginacao = number | "reticencias-inicio" | "reticencias-fim";

/** Com até este total de páginas, mostra todas; acima, a primeira, a última e as vizinhas da atual. */
const MAXIMO_SEM_RETICENCIAS = 7;
const VIZINHAS = 1;

/** 12 páginas, na 6 → [1, "…", 5, 6, 7, "…", 12]. */
const paginasVisiveis = (pagina: number, totalPaginas: number): ItemDaPaginacao[] => {
  if (totalPaginas <= MAXIMO_SEM_RETICENCIAS) {
    return Array.from({ length: totalPaginas }, (_, indice) => indice + 1);
  }

  // Perto das pontas, a janela encosta nela para manter sempre a mesma quantidade de botões.
  const inicio = Math.max(2, Math.min(pagina - VIZINHAS, totalPaginas - 2 - 2 * VIZINHAS));
  const fim = Math.min(totalPaginas - 1, Math.max(pagina + VIZINHAS, 3 + 2 * VIZINHAS));
  const meio = Array.from({ length: fim - inicio + 1 }, (_, indice) => inicio + indice);

  // "…" no lugar de uma página só não economiza nada: aí mostra o número.
  const antes: ItemDaPaginacao[] = inicio === 3 ? [2] : inicio > 3 ? ["reticencias-inicio"] : [];
  const depois: ItemDaPaginacao[] =
    fim === totalPaginas - 2 ? [totalPaginas - 1] : fim < totalPaginas - 2 ? ["reticencias-fim"] : [];

  return [1, ...antes, ...meio, ...depois, totalPaginas];
};

/**
 * EXPORTS
 */
export type { ItemDaPaginacao };
export { paginasVisiveis };
