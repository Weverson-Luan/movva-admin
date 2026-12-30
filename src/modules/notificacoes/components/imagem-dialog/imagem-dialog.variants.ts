/**
 * IMPORTS
 */
import { tv } from "tailwind-variants";

const imagemDialogVariants = tv({
  slots: {
    root: "m-auto w-fit max-w-[95vw] rounded-brand-lg border border-border bg-surface p-0 text-text shadow-2xl backdrop:bg-background/70 backdrop:backdrop-blur-sm",
    header: "flex items-center justify-between gap-4 border-b border-border px-6 py-4",
    title: "min-w-0 truncate text-sm font-semibold text-text",
    close:
      "shrink-0 rounded-brand p-1 text-muted transition hover:text-text focus-visible:outline-2 focus-visible:outline-primary",
    content: "flex justify-center p-4",
    image: "max-h-[80vh] max-w-full rounded-brand object-contain",
  },
});

/**
 * EXPORTS
 */
export { imagemDialogVariants };
