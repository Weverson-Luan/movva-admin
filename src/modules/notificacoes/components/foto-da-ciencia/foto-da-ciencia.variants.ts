/**
 * IMPORTS
 */
import { tv } from "tailwind-variants";

const fotoDaCienciaVariants = tv({
  slots: {
    button:
      "block w-fit max-w-full cursor-zoom-in rounded-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
    image: "max-h-80 max-w-full rounded-brand object-contain",
    failure: "text-sm text-muted",
  },
});

/**
 * EXPORTS
 */
export { fotoDaCienciaVariants };
