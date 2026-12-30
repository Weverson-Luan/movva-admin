/**
 * IMPORTS
 */
import { tv } from "tailwind-variants";

const tiposManutencaoListaVariants = tv({
  slots: {
    nameLine: "flex flex-wrap items-center gap-2",
    // Selo "Da empresa".
    badge:
      "inline-flex items-center rounded-full border border-primary/30 bg-primary/10 text-primary px-2.5 py-0.5 text-xs font-medium",
  },
});

// Selo da categoria: uma cor do tema por categoria.
const categoriaBadgeVariants = tv({
  base: "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
  variants: {
    categoria: {
      preventiva: "border-success/30 bg-success/15 text-success",
      corretiva: "border-danger/30 bg-danger/10 text-danger",
      preditiva: "border-info/30 bg-info/10 text-info",
    },
  },
});

/**
 * EXPORTS
 */
export { categoriaBadgeVariants, tiposManutencaoListaVariants };
