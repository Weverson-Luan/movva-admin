/**
 * IMPORTS
 */
import { tv } from "tailwind-variants";

const entregasCamposVariants = tv({
  slots: {
    root: "flex flex-col gap-4",
    item: "rounded-brand border border-border p-4",
    header: "mb-4 flex items-center justify-between gap-4",
    title: "text-sm font-semibold text-text",
    actions: "flex items-center gap-1",
    iconButton:
      "cursor-pointer rounded-sm p-2 text-muted transition-colors hover:text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40",
    fields: "grid grid-cols-1 gap-5 md:grid-cols-3",
    empty: "rounded-brand border border-dashed border-border px-5 py-8 text-center text-sm text-muted",
  },
});

/**
 * EXPORTS
 */
export { entregasCamposVariants };
