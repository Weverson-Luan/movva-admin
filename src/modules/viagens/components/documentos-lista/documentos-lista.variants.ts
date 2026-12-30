/**
 * IMPORTS
 */
import { tv } from "tailwind-variants";

const documentosListaVariants = tv({
  slots: {
    root: "flex flex-col divide-y divide-border rounded-brand border border-border",
    item: "flex items-center justify-between gap-4 px-4 py-3",
    texts: "flex min-w-0 flex-col gap-0.5",
    title: "truncate text-sm font-medium text-text",
    detail: "truncate text-xs text-muted",
    actions: "flex shrink-0 items-center gap-3",
    link: "text-sm font-medium text-primary hover:underline",
    file: "max-w-48 truncate text-xs text-muted",
    remove:
      "cursor-pointer rounded-sm p-2 text-muted transition-colors hover:text-danger focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
    empty: "rounded-brand border border-dashed border-border px-5 py-8 text-center text-sm text-muted",
  },
});

/**
 * EXPORTS
 */
export { documentosListaVariants };
