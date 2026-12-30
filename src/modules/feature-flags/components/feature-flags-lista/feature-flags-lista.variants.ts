/**
 * IMPORTS
 */
import { tv } from "tailwind-variants";

const featureFlagsListaVariants = tv({
  slots: {
    nameLine: "flex flex-wrap items-center gap-2",
    key: "mt-1 block text-xs font-normal text-muted",
    // Selo "Da empresa": criada no painel, não é padrão do sistema.
    badge:
      "inline-flex items-center rounded-full border border-primary/30 bg-primary/10 text-primary px-2.5 py-0.5 text-xs font-medium",
  },
});

/**
 * EXPORTS
 */
export { featureFlagsListaVariants };
