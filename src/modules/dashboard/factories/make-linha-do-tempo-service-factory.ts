/**
 * IMPORTS
 */
import { DashboardRepository } from "@/modules/dashboard/data/repositories/dashboard-repository";
import { ListarLinhaDoTempoService } from "@/modules/dashboard/domain/use-cases/listar-linha-do-tempo.service";
import { apiClient } from "@/shared/data/infra/http/axios";

// Único ponto que escolhe a implementação: GET /painel/linha-do-tempo pelo apiClient.
const makeLinhaDoTempoServiceFactory = () => new ListarLinhaDoTempoService(new DashboardRepository(apiClient));

/**
 * EXPORTS
 */
export { makeLinhaDoTempoServiceFactory };
