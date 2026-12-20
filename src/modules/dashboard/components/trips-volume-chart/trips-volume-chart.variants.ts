/**
 * IMPORTS
 */
import { tv } from "tailwind-variants";

const tripsVolumeChartVariants = tv({
  slots: {
    legend: "flex flex-wrap items-center gap-4",
    legendItem: "flex items-center gap-2 text-xs text-muted",
    legendDot: "size-2 rounded-full",
  },
});

const chartTooltipVariants = tv({
  slots: {
    root: "min-w-44 rounded-brand border border-border bg-sidebar/95 p-3 shadow-xl backdrop-blur",
    title: "mb-2 text-xs font-semibold text-text",
    row: "flex items-center justify-between gap-4 py-0.5 text-xs text-muted",
    label: "flex items-center gap-2",
    dot: "size-2 rounded-full",
    value: "font-semibold text-text",
  },
});

/**
 * EXPORTS
 */
export { chartTooltipVariants, tripsVolumeChartVariants };
