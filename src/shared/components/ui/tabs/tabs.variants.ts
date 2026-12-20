/**
 * IMPORTS
 */
import { tv } from "tailwind-variants";

// Abas no topo: linha fina embaixo e a aba ativa sublinhada na cor primária.
const tabsVariants = tv({
  slots: {
    root: "flex gap-1 overflow-x-auto border-b border-border",
    tab: "-mb-px shrink-0 cursor-pointer whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
  },
  variants: {
    state: {
      active: { tab: "border-primary text-text" },
      inactive: { tab: "border-transparent text-muted hover:text-text" },
    },
  },
  defaultVariants: { state: "inactive" },
});

/**
 * EXPORTS
 */
export { tabsVariants };
