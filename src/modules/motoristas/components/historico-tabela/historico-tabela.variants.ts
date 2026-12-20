/**
 * IMPORTS
 */
import { tv } from "tailwind-variants";

// Mesmo visual da tabela de motoristas, dentro do cartão da aba.
const historicoTabelaVariants = tv({
  slots: {
    root: "overflow-x-auto rounded-brand-lg border border-border",
    table: "w-full text-left text-sm",
    headCell:
      "whitespace-nowrap border-b border-border px-4 py-3 text-xs font-medium uppercase tracking-wide text-muted",
    row: "border-b border-border/60 last:border-b-0",
    cell: "whitespace-nowrap px-4 py-3 text-muted",
    skeleton: "h-4 w-20",
    empty: "px-4 py-12 text-center text-sm text-muted",
    body: "transition-opacity",
    footer: "mt-4",
  },
  variants: {
    // A página nova está chegando: a anterior fica esmaecida até ela chegar.
    isTrocandoPagina: {
      true: { body: "opacity-50" },
    },
  },
});

const historicoCelulaVariants = tv({
  slots: {
    text: "block max-w-64 truncate",
    badge: "inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium",
    actions: "flex items-center gap-2",
    link: "font-medium text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
  },
  variants: {
    isPrincipal: {
      true: { text: "font-medium text-text" },
    },
    tom: {
      success: { badge: "border-success/30 bg-success/15 text-success" },
      warning: { badge: "border-warning/30 bg-warning/15 text-warning" },
      danger: { badge: "border-danger/30 bg-danger/15 text-danger" },
      info: { badge: "border-info/30 bg-info/15 text-info" },
    },
  },
});

/**
 * EXPORTS
 */
export { historicoCelulaVariants, historicoTabelaVariants };
