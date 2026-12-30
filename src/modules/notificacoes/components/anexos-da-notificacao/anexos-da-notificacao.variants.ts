/**
 * IMPORTS
 */
import { tv } from "tailwind-variants";

const anexosDaNotificacaoVariants = tv({
  slots: {
    root: "flex flex-col divide-y divide-border rounded-brand border border-border",
    item: "flex flex-col gap-4 p-4",
    header: "flex items-center gap-3",
    icon: "shrink-0 text-muted",
    texts: "flex min-w-0 flex-1 flex-col gap-0.5",
    name: "truncate text-sm font-medium text-text",
    detail: "truncate text-xs text-muted",
    link: "shrink-0 text-sm font-medium text-primary hover:underline",
    empty: "rounded-brand border border-dashed border-border px-5 py-8 text-center text-sm text-muted",
  },
});

const visualizacaoDoAnexoVariants = tv({
  slots: {
    image: "max-h-128 max-w-full self-start rounded-brand object-contain",
    video: "max-h-128 w-full max-w-3xl rounded-brand bg-background",
    audio: "w-full max-w-xl",
    failure: "text-sm text-muted",
  },
});

/**
 * EXPORTS
 */
export { anexosDaNotificacaoVariants, visualizacaoDoAnexoVariants };
