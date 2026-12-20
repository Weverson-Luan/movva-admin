/**
 * IMPORTS
 */
import { DashboardRepository } from "@/modules/dashboard/data/repositories/dashboard-repository";
import { BuscarResumoDashboardService } from "@/modules/dashboard/domain/use-cases/buscar-resumo-dashboard.service";
import { apiClient } from "@/shared/data/infra/http/axios";

// Único ponto que escolhe a implementação: GET /painel/resumo pelo apiClient.
const makeDashboardServiceFactory = () => new BuscarResumoDashboardService(new DashboardRepository(apiClient));

/**
 * EXPORTS
 */
export { makeDashboardServiceFactory };
