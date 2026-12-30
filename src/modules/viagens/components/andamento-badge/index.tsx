/**
 * IMPORTS
 */
import { andamentoBadgeVariants } from "./andamento-badge.variants";
import { ANDAMENTO_LABEL } from "./constants";
import type { AndamentoBadgeProps } from "./interface";

// Andamento da viagem ou da entrega, com a cor do tema.
const AndamentoBadge = ({ andamento }: AndamentoBadgeProps) => {
  return <span className={andamentoBadgeVariants({ andamento })}>{ANDAMENTO_LABEL[andamento]}</span>;
};

/**
 * EXPORTS
 */
export { AndamentoBadge };
