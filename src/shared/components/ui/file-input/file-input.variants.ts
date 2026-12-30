/**
 * IMPORTS
 */
import { tv } from "tailwind-variants";

// Mesmo visual do Input: altura, borda, foco e erro.
const fileInputVariants = tv({
  slots: {
    root: "flex min-w-0 flex-col gap-2",
    label: "text-sm font-medium text-text",
    field:
      "flex h-12 items-center gap-3 rounded-brand border border-dashed bg-background/60 px-4 text-muted transition-colors",
    picker: "flex h-full min-w-0 flex-1 cursor-pointer items-center gap-3 text-sm",
    name: "truncate",
    clear:
      "cursor-pointer rounded-sm p-1 hover:text-danger focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
    error: "text-xs text-danger",
  },
  variants: {
    state: {
      default: {
        field: "border-border focus-within:border-primary/70 focus-within:ring-4 focus-within:ring-primary/15",
      },
      error: { field: "border-danger/70 ring-4 ring-danger/10" },
    },
    preenchido: { true: { name: "text-text" }, false: { name: "text-muted/70" } },
  },
  defaultVariants: { state: "default", preenchido: false },
});

/**
 * EXPORTS
 */
export { fileInputVariants };
