/**
 * IMPORTS
 */
import { tv } from "tailwind-variants";

// Selo da situação: uma cor do tema por situação.
const situacaoBadgeVariants = tv({
  base: "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
  variants: {
    situacao: {
      ativo: "border-success/30 bg-success/15 text-success",
      afastado: "border-warning/30 bg-warning/15 text-warning",
      ferias: "border-info/30 bg-info/15 text-info",
      desligado: "border-border bg-background/60 text-muted",
    },
  },
});

/**
 * EXPORTS
 */
export { situacaoBadgeVariants };
