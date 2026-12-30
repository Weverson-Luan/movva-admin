/**
 * IMPORTS
 */
import { tv } from "tailwind-variants";

const postosListaVariants = tv({
  slots: {
    nameLine: "flex flex-wrap items-center gap-2",
    // Selo "Conveniado": cor fixa do tema, não a da marca (que pode ser escura demais e parecer desativada).
    badge:
      "inline-flex items-center rounded-full border border-info/30 bg-info/10 text-info px-2.5 py-0.5 text-xs font-medium",
  },
});

/**
 * EXPORTS
 */
export { postosListaVariants };
