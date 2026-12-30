/**
 * IMPORTS
 */
import { tv } from "tailwind-variants";

const anexosCampoVariants = tv({
  slots: {
    root: "flex flex-col gap-4",
    picker:
      "flex min-h-20 items-center justify-center gap-3 rounded-brand border border-dashed bg-background/60 px-4 text-sm text-muted transition-colors focus-within:border-primary/70 focus-within:ring-4 focus-within:ring-primary/15",
    list: "flex flex-col divide-y divide-border rounded-brand border border-border",
    item: "flex items-center gap-4 px-4 py-3",
    icon: "shrink-0 text-primary",
    texts: "flex min-w-0 flex-1 flex-col gap-0.5",
    name: "truncate text-sm font-medium text-text",
    detail: "text-xs text-muted",
    remove:
      "rounded-sm p-2 text-muted transition-colors hover:text-danger focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
    error: "text-xs text-danger",
  },
  variants: {
    state: {
      default: { picker: "border-border hover:border-primary/70 hover:text-text" },
      error: { picker: "border-danger/70" },
      blocked: { picker: "border-border opacity-60" },
    },
  },
  defaultVariants: { state: "default" },
});

/**
 * EXPORTS
 */
export { anexosCampoVariants };
