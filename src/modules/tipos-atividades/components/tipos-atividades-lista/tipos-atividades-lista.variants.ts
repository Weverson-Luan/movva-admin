/**
 * IMPORTS
 */
import { tv } from "tailwind-variants";

// Uma linha por tipo: nome e categoria à esquerda, o interruptor à direita.
const tiposAtividadesListaVariants = tv({
  slots: {
    root: "overflow-hidden rounded-brand-lg border border-border bg-surface/80",
    list: "divide-y divide-border/60",
    // Sob o mouse: fundo suave e uma barra na cor da marca à esquerda.
    row: "flex items-center justify-between gap-6 px-5 py-4 transition hover:bg-primary/5 hover:shadow-[inset_3px_0_0_var(--brand-primary)]",
    info: "flex min-w-0 flex-col gap-1",
    nameLine: "flex flex-wrap items-center gap-2",
    name: "font-medium text-text",
    description: "text-sm text-muted",
    note: "text-xs font-medium text-warning",
    empty: "px-5 py-12 text-center text-sm text-muted",
  },
});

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
export { categoriaBadgeVariants, tiposAtividadesListaVariants };
