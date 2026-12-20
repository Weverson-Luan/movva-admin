/**
 * IMPORTS
 */
import { tv } from "tailwind-variants";

// Brilho no canto do card na cor da métrica (só variáveis do tema do cliente).
const indicatorCardVariants = tv({
  slots: {
    root: "relative overflow-hidden rounded-brand-lg border border-border bg-surface/80 p-5",
    header: "flex items-start justify-between gap-3",
    title: "text-sm font-medium text-muted",
    iconBox: "flex size-9 items-center justify-center rounded-brand border",
    value: "mt-5 text-4xl font-semibold tracking-tight text-text",
    footer: "mt-3 flex items-center gap-1.5 text-xs text-muted",
    variation: "font-semibold",
  },
  variants: {
    metrica: {
      viagensRealizadas: {
        root: "bg-[radial-gradient(90%_120%_at_100%_0%,color-mix(in_oklab,var(--brand-primary)_16%,transparent),transparent_60%)]",
        iconBox: "border-primary/30 bg-primary/15 text-primary",
      },
      motoristasEmJornada: {
        root: "bg-[radial-gradient(90%_120%_at_100%_0%,color-mix(in_oklab,var(--brand-info)_16%,transparent),transparent_60%)]",
        iconBox: "border-info/30 bg-info/15 text-info",
      },
      alertasConformidade: {
        root: "bg-[radial-gradient(90%_120%_at_100%_0%,color-mix(in_oklab,var(--brand-warning)_16%,transparent),transparent_60%)]",
        iconBox: "border-warning/30 bg-warning/15 text-warning",
      },
      kmRodados: {
        root: "bg-[radial-gradient(90%_120%_at_100%_0%,color-mix(in_oklab,var(--brand-success)_16%,transparent),transparent_60%)]",
        iconBox: "border-success/30 bg-success/15 text-success",
      },
    },
    tendencia: {
      melhora: { variation: "text-success" },
      piora: { variation: "text-danger" },
      estavel: { variation: "text-muted" },
    },
  },
});

/**
 * EXPORTS
 */
export { indicatorCardVariants };
