/**
 * IMPORTS
 */
import type { FC } from "react";
import { IndicatorCard } from "@/modules/dashboard/components/indicator-card";
import { OperationsTimeline } from "@/modules/dashboard/components/operations-timeline";
import { TripsVolumeChart } from "@/modules/dashboard/components/trips-volume-chart";
import type { DashboardViewModel } from "@/modules/dashboard/presentation/view-model/use-dashboard-view-model";
import { PageHeader } from "@/shared/components/ui/page-header";
import { IndicatorCardSkeleton } from "../../components/indicator-card/skeleton";

const QUANTIDADE_CARDS_CARREGANDO = 4;

const DashboardView: FC<DashboardViewModel> = ({
  titulo,
  subtitulo,
  isLoading,
  indicadores,
  volumeViagens,
  linhaDoTempo,
}) => {
  return (
    <section>
      <PageHeader title={titulo} subtitle={subtitulo} />

      <div className="flex flex-col gap-6 p-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {isLoading
            ? Array.from({ length: QUANTIDADE_CARDS_CARREGANDO }, (_, indice) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: placeholders fixos, sem identidade
                <IndicatorCardSkeleton key={indice} />
              ))
            : indicadores.map((indicador) => <IndicatorCard key={indicador.metrica} indicador={indicador} />)}
        </div>

        <TripsVolumeChart pontos={volumeViagens} isLoading={isLoading} />

        <OperationsTimeline {...linhaDoTempo} />
      </div>
    </section>
  );
};

/**
 * EXPORTS
 */
export default DashboardView;
