/**
 * IMPORTS
 */
import { tv } from "tailwind-variants";

const andamentoBadgeVariants = tv({
  base: "inline-flex shrink-0 items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
  variants: {
    andamento: {
      "em-andamento": "border-info/30 bg-info/15 text-info",
      encerrada: "border-border bg-background/60 text-muted",
      pendente: "border-warning/30 bg-warning/15 text-warning",
      entregue: "border-success/30 bg-success/15 text-success",
    },
  },
});

/**
 * EXPORTS
 */
export { andamentoBadgeVariants };
