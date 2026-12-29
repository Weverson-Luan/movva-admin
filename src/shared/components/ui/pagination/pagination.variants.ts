/**
 * IMPORTS
 */
import { tv } from "tailwind-variants";

// Rodapé de tabela: resumo à esquerda; "Por página" e a navegação numerada à direita.
const paginationVariants = tv({
  slots: {
    root: "flex flex-wrap items-center justify-between gap-4 text-sm text-muted",
    summary: "flex flex-1 flex-wrap items-center justify-between gap-4",
    summaryStrong: "font-medium text-text tabular-nums",
    pageSize: "flex items-center gap-2",
    pageSizeSelect: "w-20",
    nav: "flex items-center gap-1",
    ellipsis: "flex size-9 items-center justify-center text-muted",
  },
});

const paginationButtonVariants = tv({
  base: "flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-brand border px-2 text-sm font-medium tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40",
  variants: {
    state: {
      active: "border-primary bg-primary text-primary-text",
      inactive: "border-border text-muted hover:bg-surface hover:text-text",
    },
  },
  defaultVariants: { state: "inactive" },
});

/**
 * EXPORTS
 */
export { paginationButtonVariants, paginationVariants };
