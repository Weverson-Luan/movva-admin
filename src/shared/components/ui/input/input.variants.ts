/**
 * IMPORTS
 */
import { tv } from "tailwind-variants";

const inputVariants = tv({
  slots: {
    root: "flex flex-col gap-2",
    label: "text-sm font-medium text-text",
    field:
      "flex h-12 items-center gap-3 rounded-brand border bg-background/60 px-4 text-muted transition-colors focus-within:text-text",
    input: "h-full flex-1 bg-transparent text-sm text-text outline-none placeholder:text-muted/70",
    error: "text-xs text-danger",
  },
  variants: {
    state: {
      default: {
        field: "border-border focus-within:border-primary/70 focus-within:ring-4 focus-within:ring-primary/15",
      },
      error: { field: "border-danger/70 ring-4 ring-danger/10" },
    },
  },
  defaultVariants: { state: "default" },
});

/**
 * EXPORTS
 */
export { inputVariants };
