/**
 * IMPORTS
 */
import { useQuery } from "@tanstack/react-query";
import { makeBuscarViagemServiceFactory } from "@/modules/viagens/factories/make-viagens-service-factory";
import { VIAGENS_QUERY_KEY } from "./use-viagens";

const buscarViagemService = makeBuscarViagemServiceFactory();

// Erro (404, rede) vira toast no QueryCache.
const useViagem = (viagemId: string) =>
  useQuery({
    queryKey: [...VIAGENS_QUERY_KEY, "detalhe", viagemId],
    queryFn: () => buscarViagemService.execute(viagemId),
    enabled: Boolean(viagemId),
  });

/**
 * EXPORTS
 */
export { useViagem };
