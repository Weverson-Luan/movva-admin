/**
 * IMPORTS
 */
import { SITUACAO_LABEL } from "./constants";
import type { SituacaoBadgeProps } from "./interface";
import { situacaoBadgeVariants } from "./situacao-badge.variants";

// Situação do motorista (ativo, afastado, férias, desligado) com a cor do tema.
const SituacaoBadge = ({ situacao }: SituacaoBadgeProps) => {
  return <span className={situacaoBadgeVariants({ situacao })}>{SITUACAO_LABEL[situacao]}</span>;
};

/**
 * EXPORTS
 */
export { SituacaoBadge };
