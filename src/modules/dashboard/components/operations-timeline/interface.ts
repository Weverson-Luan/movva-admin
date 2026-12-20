/**
 * IMPORTS
 */
import type {
  EventoLinhaDoTempoItem,
  LinhaDoTempoViewModel,
} from "@/modules/dashboard/presentation/view-model/use-linha-do-tempo-view-model";

type OperationsTimelineProps = LinhaDoTempoViewModel;

type TimelinePostCardProps = {
  evento: EventoLinhaDoTempoItem;
};

/**
 * EXPORTS
 */
export type { OperationsTimelineProps, TimelinePostCardProps };
