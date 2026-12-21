/**
 * IMPORTS
 */
import { tv } from "tailwind-variants";

// Uma linha por forma de pagamento: o nome (com o selo "Da empresa" nas criadas no painel) à
// esquerda, o interruptor à direita.
const formasPagamentoListaVariants = tv({
  slots: {
    root: "overflow-hidden rounded-brand-lg border border-border bg-surface/80",
    list: "divide-y divide-border/60",
    row: "flex items-center justify-between gap-6 px-5 py-4",
    name: "flex items-center gap-2 font-medium text-text",
    badge:
      "inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary",
    empty: "px-5 py-12 text-center text-sm text-muted",
  },
});

/**
 * EXPORTS
 */
export { formasPagamentoListaVariants };
