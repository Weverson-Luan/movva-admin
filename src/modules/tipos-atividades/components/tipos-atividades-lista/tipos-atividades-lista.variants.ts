/**
 * IMPORTS
 */
import { tv } from "tailwind-variants";

// Selo da categoria: uma cor do tema por categoria.
const categoriaBadgeVariants = tv({
  base: "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
  variants: {
    categoria: {
      trabalho: "border-success/30 bg-success/15 text-success",
      descanso: "border-warning/30 bg-warning/15 text-warning",
      outros: "border-border bg-background/60 text-muted",
    },
  },
});

/**
 * EXPORTS
 */
export { categoriaBadgeVariants };
