/**
 * IMPORTS
 */
import { tv } from "tailwind-variants";

const motoristasTableVariants = tv({
  slots: {
    root: "overflow-hidden rounded-brand-lg border border-border bg-surface/80",
    table: "w-full text-left text-sm",
    headCell: "border-b border-border px-5 py-3 text-xs font-medium uppercase tracking-wide text-muted",
    row: "border-b border-border/60 last:border-b-0",
    // Linha de motorista: clicável, abre o detalhe.
    clickableRow: "cursor-pointer border-b border-border/60 transition-colors last:border-b-0 hover:bg-primary/5",
    nameButton:
      "cursor-pointer rounded-sm text-left font-medium text-text hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
    cell: "px-5 py-4 text-text",
    mutedCell: "px-5 py-4 text-muted",
    empty: "px-5 py-12 text-center text-sm text-muted",
  },
});

/**
 * EXPORTS
 */
export { motoristasTableVariants };
