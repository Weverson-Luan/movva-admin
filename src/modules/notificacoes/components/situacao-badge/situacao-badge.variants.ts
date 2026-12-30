/**
 * IMPORTS
 */
import { tv } from "tailwind-variants";

const situacaoBadgeVariants = tv({
  base: "inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
  variants: {
    situacao: {
      "nao-lida": "border-border bg-background/60 text-muted",
      lida: "border-success/30 bg-success/15 text-success",
      "ciencia-pendente": "border-warning/30 bg-warning/15 text-warning",
      "ciencia-confirmada": "border-success/30 bg-success/15 text-success",
    },
  },
});

/**
 * EXPORTS
 */
export { situacaoBadgeVariants };
