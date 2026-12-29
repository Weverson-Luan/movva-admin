/**
 * IMPORTS
 */
import { type PaginacaoDaLista, usePaginacaoDaLista } from "./use-paginacao-da-lista";

/**
 * Pagina no navegador uma lista que a API devolve inteira (ex.: tipos de atividade). Lista que a API
 * já pagina usa `usePaginacaoDaLista` direto.
 */
const usePaginacaoLocal = <T>(itens: T[], nomeDosItens: string): { itens: T[]; paginacao: PaginacaoDaLista } => {
  const controle = usePaginacaoDaLista();
  const totalPaginas = Math.ceil(itens.length / controle.limite);
  // A lista pode encolher (outra empresa): a página nunca passa da última.
  const pagina = Math.min(controle.pagina, Math.max(totalPaginas, 1));
  const inicio = (pagina - 1) * controle.limite;

  return {
    itens: itens.slice(inicio, inicio + controle.limite),
    paginacao: { ...controle, pagina, total: itens.length, totalPaginas, nomeDosItens, isTrocandoPagina: false },
  };
};

/**
 * EXPORTS
 */
export { usePaginacaoLocal };
