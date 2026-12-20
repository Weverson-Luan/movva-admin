/**
 * IMPORTS
 */
import { tv } from "tailwind-variants";

const cardVariants = tv({
  base: "relative overflow-hidden rounded-brand-lg border border-border bg-surface/80 p-6 shadow-[0_1px_0_0_var(--brand-border)_inset]",
});

const cardHeaderVariants = tv({
  slots: {
    root: "mb-6 flex flex-wrap items-start justify-between gap-4",
    title: "text-base font-semibold text-text",
    description: "mt-1 text-sm text-muted",
  },
});

/**
 * EXPORTS
 */
export { cardHeaderVariants, cardVariants };
