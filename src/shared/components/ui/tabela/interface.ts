/**
 * IMPORTS
 */
import type { ReactNode } from "react";

type ColunaDaTabela<T> = {
  titulo: string;
  renderizar: (item: T) => ReactNode;
  /** `apoio` = texto secundário, em cinza. */
  tom?: "padrao" | "apoio";
  /** Tem controle próprio (ex.: interruptor): clicar nela não abre a linha. */
  isInterativa?: boolean;
};

type TabelaProps<T> = {
  /** A primeira coluna é a do nome: com `onAbrir`, vira o botão que abre a linha. */
  colunas: ColunaDaTabela<T>[];
  itens: T[];
  idDoItem: (item: T) => string;
  isLoading: boolean;
  textoVazio: string;
  /** Clique na linha ou no nome. Sem ele, a linha não é clicável. */
  onAbrir?: (id: string) => void;
  /** Linhas que abrem; as demais ficam sem clique e sem lápis. Sem ele, com `onAbrir`, todas abrem. */
  podeAbrir?: (item: T) => boolean;
  /** Mostra o lápis no fim da linha: abrir é editar. Recebe o nome lido pelo leitor de tela. */
  nomeParaEditar?: (item: T) => string;
};

/**
 * EXPORTS
 */
export type { ColunaDaTabela, TabelaProps };
