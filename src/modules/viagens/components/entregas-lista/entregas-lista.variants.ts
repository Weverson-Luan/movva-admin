/**
 * IMPORTS
 */
import { tv } from "tailwind-variants";

const entregasListaVariants = tv({
  slots: {
    root: "flex flex-col divide-y divide-border rounded-brand border border-border",
    item: "flex items-start gap-4 px-4 py-3",
    order:
      "flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-semibold text-primary",
    texts: "flex min-w-0 flex-1 flex-col gap-0.5",
    title: "text-sm font-medium text-text",
    detail: "text-xs text-muted",
    links: "mt-1 flex gap-4",
    link: "text-xs font-medium text-primary hover:underline",
    empty: "rounded-brand border border-dashed border-border px-5 py-8 text-center text-sm text-muted",
  },
});

/**
 * EXPORTS
 */
export { entregasListaVariants };
