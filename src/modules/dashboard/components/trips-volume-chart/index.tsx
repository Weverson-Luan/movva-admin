/**
 * IMPORTS
 */
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useTheme } from "@/shared/brand/use-theme";

// components
import { Card, CardHeader } from "@/shared/components/ui/card";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { ChartTooltip } from "./chart-tooltip";
// constants
import { ALTURA_GRAFICO, SERIES_VOLUME } from "./constants";
// typings
import type { TripsVolumeChartProps } from "./interface";
// variants css
import { tripsVolumeChartVariants } from "./trips-volume-chart.variants";

const TripsVolumeChart = ({ pontos, isLoading }: TripsVolumeChartProps) => {
  const theme = useTheme();
  const styles = tripsVolumeChartVariants();

  const eixo = { fill: theme.muted, fontSize: 12 };

  const legenda = (
    <div className={styles.legend()}>
      {SERIES_VOLUME.map(({ status, label, corTema }) => (
        <span key={status} className={styles.legendItem()}>
          <span className={styles.legendDot()} style={{ backgroundColor: theme[corTema] }} />
          {label}
        </span>
      ))}
    </div>
  );

  return (
    <Card className="bg-[radial-gradient(70%_90%_at_50%_0%,color-mix(in_oklab,var(--brand-primary)_8%,transparent),transparent_70%)]">
      <CardHeader title="Viagens — últimos 30 dias" description="Volume diário de viagens por status" aside={legenda} />

      {isLoading ? (
        <Skeleton style={{ height: ALTURA_GRAFICO }} />
      ) : (
        <ResponsiveContainer width="100%" height={ALTURA_GRAFICO}>
          <LineChart data={pontos} margin={{ top: 8, right: 8, bottom: 0, left: -16 }}>
            <CartesianGrid vertical={false} stroke={theme.border} strokeDasharray="0" />
            <XAxis dataKey="dia" tick={eixo} tickLine={false} axisLine={false} interval={1} tickMargin={12} />
            <YAxis tick={eixo} tickLine={false} axisLine={false} allowDecimals={false} />
            <Tooltip content={<ChartTooltip />} cursor={{ stroke: theme.border }} />
            {SERIES_VOLUME.map(({ status, label, corTema }) => (
              <Line
                key={status}
                type="monotone"
                dataKey={status}
                name={label}
                stroke={theme[corTema]}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, strokeWidth: 0 }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      )}
    </Card>
  );
};

/**
 * EXPORTS
 */
export { TripsVolumeChart };
