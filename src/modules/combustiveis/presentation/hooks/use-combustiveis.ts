/**
 * IMPORTS
 */
import { useQuery } from "@tanstack/react-query";
import { makeListarCombustiveisServiceFactory } from "@/modules/combustiveis/factories/make-combustiveis-service-factory";

const listarCombustiveisService = makeListarCombustiveisServiceFactory();

const COMBUSTIVEIS_QUERY_KEY = ["combustiveis"] as const;

// Erro vira toast no QueryCache (src/shared/data/infra/query-client.ts).
const useCombustiveis = () =>
  useQuery({
    queryKey: COMBUSTIVEIS_QUERY_KEY,
    queryFn: () => listarCombustiveisService.execute(),
  });

/**
 * EXPORTS
 */
export { COMBUSTIVEIS_QUERY_KEY, useCombustiveis };
