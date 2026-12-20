/**
 * IMPORTS
 */
import type { VolumeViagensPonto } from "@/modules/dashboard/presentation/view-model/use-dashboard-view-model";

type TripsVolumeChartProps = {
  pontos: VolumeViagensPonto[];
  isLoading: boolean;
};

type ChartTooltipProps = {
  active?: boolean;
  label?: string | number;
  payload?: ReadonlyArray<{ dataKey?: unknown; value?: unknown }>;
};

/**
 * EXPORTS
 */
export type { ChartTooltipProps, TripsVolumeChartProps };
