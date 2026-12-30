/**
 * IMPORTS
 */
import { tv } from "tailwind-variants";

const campoDetalheVariants = tv({
  slots: {
    root: "flex min-w-0 flex-col gap-1",
    rotulo: "text-xs font-medium uppercase tracking-wide text-muted",
    linha: "flex flex-wrap items-center gap-2",
    valor: "truncate text-sm text-text",
  },
});

const destaqueVariants = tv({
  base: "inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium",
  variants: {
    tom: {
      success: "border-success/30 bg-success/15 text-success",
      warning: "border-warning/30 bg-warning/15 text-warning",
      danger: "border-danger/30 bg-danger/15 text-danger",
    },
  },
});

/**
 * EXPORTS
 */
export { campoDetalheVariants, destaqueVariants };
