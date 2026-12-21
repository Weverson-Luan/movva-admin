/**
 * IMPORTS
 */
import { useQuery } from "@tanstack/react-query";
import { makeBuscarPostoServiceFactory } from "@/modules/postos/factories/make-postos-service-factory";
import { POSTOS_QUERY_KEY } from "./use-postos";

const buscarPostoService = makeBuscarPostoServiceFactory();

// Erro (ex.: 404) vira toast no QueryCache. Sem id (posto novo), não busca.
const usePosto = (postoId: string | null) =>
  useQuery({
    queryKey: [...POSTOS_QUERY_KEY, "detalhe", postoId],
    queryFn: () => buscarPostoService.execute(postoId as string),
    enabled: postoId !== null,
  });

/**
 * EXPORTS
 */
export { usePosto };
