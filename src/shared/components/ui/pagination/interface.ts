/**
 * IMPORTS
 */
import type { ReactNode } from "react";

type PaginationProps = {
  pagina: number;
  totalPaginas: number;
  /** Total de registros, somando todas as páginas. */
  total: number;
  limite: number;
  opcoesDeLimite: number[];
  /** No plural: "Mostrando 1–20 de 134 atividades". */
  nomeDosItens: string;
  /** Página nova chegando: os botões ficam desabilitados. */
  isTrocandoPagina: boolean;
  onIrParaPagina: (pagina: number) => void;
  onTrocarLimite: (limite: number) => void;
};

type PaginationButtonProps = {
  label: string;
  isActive?: boolean;
  disabled?: boolean;
  onClick: () => void;
  children: ReactNode;
};

/**
 * EXPORTS
 */
export type { PaginationButtonProps, PaginationProps };
