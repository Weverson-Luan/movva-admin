/**
 * IMPORTS
 */
import { tv } from "tailwind-variants";

// Mesmo visual do Input, com altura para texto longo.
const textareaVariants = tv({
  slots: {
    root: "flex flex-col gap-2",
    label: "text-sm font-medium text-text",
    textarea:
      "min-h-32 resize-y rounded-brand border bg-background/60 px-4 py-3 text-sm text-text outline-none transition-colors placeholder:text-muted/70",
    footer: "flex justify-between gap-4 text-xs",
    error: "text-danger",
    counter: "ml-auto text-muted",
  },
  variants: {
    state: {
      default: { textarea: "border-border focus:border-primary/70 focus:ring-4 focus:ring-primary/15" },
      error: { textarea: "border-danger/70 ring-4 ring-danger/10" },
    },
  },
  defaultVariants: { state: "default" },
});

/**
 * EXPORTS
 */
export { textareaVariants };
