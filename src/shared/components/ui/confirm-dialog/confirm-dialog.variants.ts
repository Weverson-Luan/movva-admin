/**
 * IMPORTS
 */
import { tv } from "tailwind-variants";

const confirmDialogVariants = tv({
  slots: {
    root: "m-auto w-full max-w-md rounded-brand-lg border border-border bg-surface p-0 text-text shadow-2xl backdrop:bg-background/70 backdrop:backdrop-blur-sm",
    content: "flex flex-col gap-2 p-6",
    title: "text-lg font-semibold text-text",
    description: "text-sm text-muted",
    actions: "flex justify-end gap-3 border-t border-border px-6 py-4",
  },
});

/**
 * EXPORTS
 */
export { confirmDialogVariants };
