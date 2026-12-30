/**
 * IMPORTS
 */
import { tv } from "tailwind-variants";

const motoristaFotoVariants = tv({
  slots: {
    root: "flex flex-col items-center gap-3",
    avatar:
      "relative flex size-28 items-center justify-center overflow-hidden rounded-full border border-avatar-border bg-primary/15 text-2xl font-semibold text-text",
    image: "size-full object-cover",
    overlay: "absolute inset-0 flex items-center justify-center bg-background/70 text-text",
    action:
      "inline-flex cursor-pointer items-center gap-1.5 rounded-brand px-2 py-1 text-xs font-medium text-primary transition-colors hover:bg-primary/10 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-primary",
    input: "sr-only",
  },
  variants: {
    state: {
      idle: { overlay: "hidden" },
      uploading: { action: "pointer-events-none cursor-wait opacity-60" },
    },
  },
  defaultVariants: { state: "idle" },
});

/**
 * EXPORTS
 */
export { motoristaFotoVariants };
