/**
 * IMPORTS
 */
import { tv } from "tailwind-variants";

const breadcrumbVariants = tv({
  slots: {
    list: "flex flex-wrap items-center gap-1.5 text-sm text-muted",
    step: "flex items-center gap-1.5",
    link: "rounded-sm transition-colors hover:text-text hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
    current: "font-medium text-text",
    separator: "shrink-0 text-muted/60",
  },
});

/**
 * EXPORTS
 */
export { breadcrumbVariants };
