/**
 * IMPORTS
 */
import { tv } from "tailwind-variants";

const documentoFormVariants = tv({
  slots: {
    root: "flex flex-col gap-5",
    fields: "grid grid-cols-1 gap-5 md:grid-cols-2",
  },
});

/**
 * EXPORTS
 */
export { documentoFormVariants };
