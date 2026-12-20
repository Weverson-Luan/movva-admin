/**
 * IMPORTS
 */
import type { ReactNode } from "react";

type PageHeaderProps = {
  title: string;
  subtitle?: string;
  /** Item à direita (busca, ações). */
  aside?: ReactNode;
};

/**
 * EXPORTS
 */
export type { PageHeaderProps };
