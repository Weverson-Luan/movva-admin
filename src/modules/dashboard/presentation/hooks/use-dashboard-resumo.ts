/**
 * IMPORTS
 */
import { useQuery } from "@tanstack/react-query";
import { makeDashboardServiceFactory } from "@/modules/dashboard/factories/make-dashboard-service-factory";

const dashboardService = makeDashboardServiceFactory();

// Erro vira toast no QueryCache (src/shared/data/infra/query-client.ts).
const useDashboardResumo = () =>
  useQuery({
    queryKey: ["dashboard", "resumo"],
    queryFn: () => dashboardService.execute(),
  });

/**
 * EXPORTS
 */
export { useDashboardResumo };
