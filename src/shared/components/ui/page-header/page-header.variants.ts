/**
 * IMPORTS
 */
import { tv } from "tailwind-variants";

const pageHeaderVariants = tv({
  slots: {
    root: "flex flex-wrap items-center justify-between gap-4 border-b border-border px-8 py-6",
    trail: "mb-2",
    title: "text-2xl font-semibold tracking-tight text-text",
    subtitle: "mt-1 text-sm text-muted",
  },
});

/**
 * EXPORTS
 */
export { pageHeaderVariants };
