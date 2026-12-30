/**
 * IMPORTS
 */
import { tv } from "tailwind-variants";

// `border-separate`: com as bordas unidas, o navegador não desenha a barra lateral da linha.
const tabelaVariants = tv({
  slots: {
    root: "overflow-x-auto rounded-brand-lg border border-border bg-surface/80",
    table: "w-full border-separate border-spacing-0 text-left text-sm",
    headCell: "border-b border-border px-5 py-3 text-xs font-medium uppercase tracking-wide text-muted",
    // Sob o mouse: fundo suave e uma barra na cor da marca à esquerda.
    row: "group/linha transition-colors hover:bg-primary/5",
    cell: "border-b border-border/60 px-5 py-4 first:group-hover/linha:shadow-[inset_3px_0_0_var(--brand-primary)] group-last/linha:border-b-0",
    actionCell: "w-12",
    openButton:
      "cursor-pointer rounded-sm text-left font-medium text-text hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
    editButton:
      "flex cursor-pointer items-center rounded-sm p-1 text-muted transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
    name: "font-medium",
    empty: "px-5 py-12 text-center text-sm text-muted",
  },
  variants: {
    clicavel: { true: { row: "cursor-pointer" } },
    tom: { padrao: { cell: "text-text" }, apoio: { cell: "text-muted" } },
  },
  defaultVariants: { clicavel: false, tom: "padrao" },
});

/**
 * EXPORTS
 */
export { tabelaVariants };
