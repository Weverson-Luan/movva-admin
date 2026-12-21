/**
 * IMPORTS
 */
import { tv } from "tailwind-variants";

// Uma linha por combustível: nome, unidade e descrição à esquerda, o interruptor à direita.
const combustiveisListaVariants = tv({
  slots: {
    root: "overflow-hidden rounded-brand-lg border border-border bg-surface/80",
    list: "divide-y divide-border/60",
    row: "flex items-center justify-between gap-6 px-5 py-4",
    info: "flex min-w-0 flex-col gap-1",
    nameLine: "flex flex-wrap items-center gap-2",
    name: "font-medium text-text",
    badge:
      "inline-flex items-center rounded-full border border-border bg-background/60 px-2.5 py-0.5 text-xs font-medium text-muted",
    description: "text-sm text-muted",
    empty: "px-5 py-12 text-center text-sm text-muted",
  },
});

/**
 * EXPORTS
 */
export { combustiveisListaVariants };
