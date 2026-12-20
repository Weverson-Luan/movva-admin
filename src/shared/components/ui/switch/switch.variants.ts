/**
 * IMPORTS
 */
import { tv } from "tailwind-variants";

const switchVariants = tv({
  slots: {
    track:
      "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-50",
    thumb: "inline-block size-4 rounded-full shadow transition-transform",
  },
  variants: {
    state: {
      on: { track: "border-primary bg-primary", thumb: "translate-x-6 bg-primary-text" },
      off: { track: "border-border bg-border", thumb: "translate-x-1 bg-surface" },
    },
  },
  defaultVariants: { state: "off" },
});

/**
 * EXPORTS
 */
export { switchVariants };
