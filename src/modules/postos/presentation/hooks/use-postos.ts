/**
 * IMPORTS
 */
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { makeListarPostosServiceFactory } from "@/modules/postos/factories/make-postos-service-factory";
import type { ListarPostosRequest } from "@/shared/interfaces/http/postos/posto";

const listarPostosService = makeListarPostosServiceFactory();

/** Prefixo das consultas de postos: salvar ou ativar invalida a lista e o detalhe. */
const POSTOS_QUERY_KEY = ["postos"] as const;

// Erro vira toast no QueryCache (src/shared/data/infra/query-client.ts).
// Trocando de página, a anterior fica na tela até a nova chegar.
const usePostos = (params: ListarPostosRequest) =>
  useQuery({
    queryKey: [...POSTOS_QUERY_KEY, "lista", params],
    queryFn: () => listarPostosService.execute(params),
    placeholderData: keepPreviousData,
  });

/**
 * EXPORTS
 */
export { POSTOS_QUERY_KEY, usePostos };
