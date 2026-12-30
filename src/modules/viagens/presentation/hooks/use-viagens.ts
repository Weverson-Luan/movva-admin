/**
 * IMPORTS
 */
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { makeListarViagensServiceFactory } from "@/modules/viagens/factories/make-viagens-service-factory";
import type { ListarViagensRequest } from "@/shared/interfaces/http/viagens/viagem";

const listarViagensService = makeListarViagensServiceFactory();

/** Prefixo das consultas de viagens: criar, cancelar ou anexar invalida a lista e o detalhe. */
const VIAGENS_QUERY_KEY = ["viagens"] as const;

// Erro vira toast no QueryCache (src/shared/data/infra/query-client.ts).
// Trocando de página, a anterior fica na tela até a nova chegar. `enabled`: o admin só busca
// depois de escolher a empresa.
const useViagens = (params: ListarViagensRequest, enabled: boolean) =>
  useQuery({
    queryKey: [...VIAGENS_QUERY_KEY, "lista", params],
    queryFn: () => listarViagensService.execute(params),
    placeholderData: keepPreviousData,
    enabled,
  });

/**
 * EXPORTS
 */
export { useViagens, VIAGENS_QUERY_KEY };
