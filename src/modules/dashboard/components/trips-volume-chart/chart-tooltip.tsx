/**
 * IMPORTS
 */
import { useTheme } from "@/shared/brand/use-theme";
import { SERIES_VOLUME } from "./constants";
import type { ChartTooltipProps } from "./interface";
import { chartTooltipVariants } from "./trips-volume-chart.variants";

const ChartTooltip = ({ active, label, payload }: ChartTooltipProps) => {
  const theme = useTheme();
  const styles = chartTooltipVariants();

  if (!active || !payload?.length) return null;

  return (
    <div className={styles.root()}>
      <p className={styles.title()}>{label}</p>
      {SERIES_VOLUME.map(({ status, label: serieLabel, corTema }) => {
        const item = payload.find((entry) => entry.dataKey === status);
        return (
          <div key={status} className={styles.row()}>
            <span className={styles.label()}>
              <span className={styles.dot()} style={{ backgroundColor: theme[corTema] }} />
              {serieLabel}
            </span>
            <span className={styles.value()}>{String(item?.value ?? 0)}</span>
          </div>
        );
      })}
    </div>
  );
};

/**
 * EXPORTS
 */
export { ChartTooltip };
