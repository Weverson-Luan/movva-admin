/**
 * IMPORTS
 */
import { tv } from "tailwind-variants";

// Uma linha por posto: nome (abre a edição), bandeira e cidade à esquerda, o interruptor à direita.
const postosListaVariants = tv({
  slots: {
    root: "overflow-hidden rounded-brand-lg border border-border bg-surface/80",
    list: "divide-y divide-border/60",
    // Sob o mouse: fundo suave e uma barra na cor da marca à esquerda.
    row: "flex items-center justify-between gap-6 px-5 py-4 transition hover:bg-primary/5 hover:shadow-[inset_3px_0_0_var(--brand-primary)]",
    info: "flex min-w-0 flex-1 flex-col gap-1 text-left",
    nameLine: "flex flex-wrap items-center gap-2",
    name: "font-medium text-text hover:text-primary",
    // Selo "Conveniado": cor fixa do tema, não a da marca (que pode ser escura demais e parecer desativada).
    badge:
      "inline-flex items-center rounded-full border border-info/30 bg-info/10 px-2.5 py-0.5 text-xs font-medium text-info",
    details: "text-sm text-muted",
    empty: "px-5 py-12 text-center text-sm text-muted",
  },
});

/**
 * EXPORTS
 */
export { postosListaVariants };
