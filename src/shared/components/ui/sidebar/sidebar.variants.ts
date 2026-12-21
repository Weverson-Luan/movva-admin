/**
 * IMPORTS
 */
import { tv } from "tailwind-variants";

const sidebarVariants = tv({
  slots: {
    root: "flex h-full w-64 shrink-0 flex-col border-r border-border bg-sidebar px-4 py-6",
    brand: "mb-8 flex items-center gap-3 px-2",
    logo: "flex size-10 items-center justify-center rounded-brand bg-primary text-primary-text shadow-[0_0_24px_-4px_var(--brand-primary)]",
    appName: "text-sm font-semibold text-text",
    appDescription: "text-xs text-muted",
    nav: "flex flex-1 flex-col gap-1",
    colorMode: "flex items-center gap-3 rounded-brand border border-border bg-surface/60 px-3 py-2.5",
    colorModeLabel: "flex-1 text-sm font-medium text-text",
  },
});

const sidebarItemVariants = tv({
  base: "flex items-center gap-3 rounded-brand border px-3 py-2.5 text-sm font-medium transition-colors",
  variants: {
    state: {
      active: "border-primary/30 bg-primary/15 text-text",
      idle: "border-transparent text-muted hover:bg-surface hover:text-text",
    },
  },
  defaultVariants: { state: "idle" },
});

// Grupo do menu: a seta gira ao abrir; as páginas ficam recuadas sob uma linha à esquerda.
const sidebarGroupVariants = tv({
  slots: {
    chevron: "shrink-0 transition-transform",
    itens: "mt-1 ml-5 flex flex-col gap-1 border-l border-border pl-3",
    subItens: "mt-1 ml-3 flex flex-col gap-1 border-l border-border pl-3",
  },
  variants: {
    open: {
      true: { chevron: "rotate-180" },
      false: { chevron: "" },
    },
  },
});

const sidebarSubItemVariants = tv({
  base: "rounded-brand px-3 py-2 text-sm font-medium transition-colors",
  variants: {
    state: {
      active: "bg-primary/15 text-text",
      idle: "text-muted hover:bg-surface hover:text-text",
    },
  },
  defaultVariants: { state: "idle" },
});

/**
 * EXPORTS
 */
export { sidebarGroupVariants, sidebarItemVariants, sidebarSubItemVariants, sidebarVariants };
