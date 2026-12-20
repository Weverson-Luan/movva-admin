/**
 * IMPORTS
 */
import { tv } from "tailwind-variants";

// Mesmo visual do Input: altura, borda, foco e erro.
const selectVariants = tv({
  slots: {
    root: "flex flex-col gap-2",
    label: "text-sm font-medium text-text",
    field:
      "flex h-12 items-center rounded-brand border bg-background/60 px-4 text-muted transition-colors focus-within:text-text",
    select: "h-full flex-1 cursor-pointer bg-transparent text-sm text-text outline-none",
    error: "text-xs text-danger",
  },
  variants: {
    state: {
      default: {
        field: "border-border focus-within:border-primary/70 focus-within:ring-4 focus-within:ring-primary/15",
      },
      error: { field: "border-danger/70 ring-4 ring-danger/10" },
    },
    size: {
      sm: { field: "h-9 px-3" },
      md: {},
    },
    hideLabel: {
      true: { label: "sr-only" },
    },
  },
  defaultVariants: { state: "default", size: "md" },
});

/**
 * EXPORTS
 */
export { selectVariants };
