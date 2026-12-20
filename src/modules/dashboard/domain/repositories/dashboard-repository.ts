/**
 * IMPORTS
 */
import type {
  DashboardResumoRequest,
  DashboardResumoResponse,
} from "@/shared/interfaces/http/dashboard/dashboard-resumo";
import type { LinhaDoTempoRequest, LinhaDoTempoResponse } from "@/shared/interfaces/http/dashboard/linha-do-tempo";

interface IDashboardRepository {
  /** Indicadores da semana e volume diário de viagens dos últimos 30 dias. */
  buscarResumo(params: DashboardResumoRequest): Promise<DashboardResumoResponse>;

  /** Uma página do que os motoristas fizeram, do mais recente ao mais antigo (cursor em `antesDe` + `antesDoEvento`). */
  listarLinhaDoTempo(params: LinhaDoTempoRequest): Promise<LinhaDoTempoResponse>;
}

/**
 * EXPORTS
 */
export type { IDashboardRepository };
