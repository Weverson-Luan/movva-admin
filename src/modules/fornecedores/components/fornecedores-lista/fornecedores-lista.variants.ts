/**
 * IMPORTS
 */
import { tv } from "tailwind-variants";

// Selo do ramo (Oficina, Borracharia...).
const ramoBadgeVariants = tv({
  base: "inline-flex items-center rounded-full border border-primary/30 bg-primary/10 text-primary px-2.5 py-0.5 text-xs font-medium",
});

/**
 * EXPORTS
 */
export { ramoBadgeVariants };
