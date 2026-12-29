/**
 * IMPORTS
 */
import { useState } from "react";

/** Rodapé de uma lista: onde está, quantos há e como andar entre as páginas. */
type PaginacaoDaLista = {
  pagina: number;
  totalPaginas: number;
  /** Total de registros, somando todas as páginas. */
  total: number;
  limite: number;
  opcoesDeLimite: number[];
  /** No plural: "Mostrando 1–20 de 34 fornecedores". */
  nomeDosItens: string;
  /** A página nova está chegando; a anterior continua na tela. */
  isTrocandoPagina: boolean;
  onIrParaPagina: (pagina: number) => void;
  onTrocarLimite: (limite: number) => void;
};

const PAGINA_INICIAL = 1;
/** O backend aceita até 100. */
const OPCOES_DE_LIMITE = [10, 20, 50, 100];
const LIMITE_PADRAO = 20;

/** Página e itens por página de uma lista. Outro tamanho muda o que cabe em cada página: volta à primeira. */
const usePaginacaoDaLista = () => {
  const [pagina, setPagina] = useState(PAGINA_INICIAL);
  const [limite, setLimite] = useState(LIMITE_PADRAO);

  return {
    pagina,
    limite,
    opcoesDeLimite: OPCOES_DE_LIMITE,
    onIrParaPagina: setPagina,
    onTrocarLimite: (novoLimite: number) => {
      setLimite(novoLimite);
      setPagina(PAGINA_INICIAL);
    },
  };
};

/**
 * EXPORTS
 */
export type { PaginacaoDaLista };
export { usePaginacaoDaLista };
