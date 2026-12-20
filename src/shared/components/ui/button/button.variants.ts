/**
 * IMPORTS
 */
import { tv } from "tailwind-variants";

const buttonVariants = tv({
  base: "inline-flex items-center justify-center gap-2 rounded-brand font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60",
  variants: {
    appearance: {
      primary:
        "bg-primary text-primary-text shadow-[0_8px_24px_-8px_var(--brand-primary)] hover:brightness-110 active:brightness-95",
      ghost: "border border-border text-muted hover:bg-surface hover:text-text",
      danger: "bg-danger text-primary-text hover:brightness-110 active:brightness-95",
    },
    size: {
      sm: "h-8 px-3 text-xs",
      md: "h-10 px-4 text-sm",
      lg: "h-12 px-5 text-base",
    },
  },
  defaultVariants: { appearance: "primary", size: "md" },
});

/**
 * EXPORTS
 */
export { buttonVariants };
