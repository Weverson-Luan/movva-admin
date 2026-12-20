/**
 * IMPORTS
 */
import type { HTMLAttributes } from "react";

type CardProps = HTMLAttributes<HTMLDivElement>;

type CardHeaderProps = {
  title: string;
  description?: string;
  /** Conteúdo à direita do título (ex.: legenda, link). */
  aside?: React.ReactNode;
};

/**
 * EXPORTS
 */
export type { CardHeaderProps, CardProps };
