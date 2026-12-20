/**
 * IMPORTS
 */
import type { VolumeViagensPonto } from "@/modules/dashboard/presentation/view-model/use-dashboard-view-model";
import type { Theme } from "@/shared/brand/brand";

type StatusViagemSerie = Exclude<keyof VolumeViagensPonto, "dia">;

type SerieVolume = {
  status: StatusViagemSerie;
  label: string;
  /** Cor do tema do cliente usada na linha e na legenda. */
  corTema: keyof Pick<Theme, "success" | "info" | "warning" | "danger">;
};

const SERIES_VOLUME: SerieVolume[] = [
  { status: "concluidas", label: "Concluídas", corTema: "success" },
  { status: "emAndamento", label: "Em andamento", corTema: "info" },
  { status: "comAlerta", label: "Com alerta", corTema: "warning" },
  { status: "canceladas", label: "Canceladas", corTema: "danger" },
];

const ALTURA_GRAFICO = 320;

/**
 * EXPORTS
 */
export type { SerieVolume, StatusViagemSerie };
export { ALTURA_GRAFICO, SERIES_VOLUME };
