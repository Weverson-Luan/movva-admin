/**
 * IMPORTS
 */
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { makeListarNotificacoesServiceFactory } from "@/modules/notificacoes/factories/make-notificacoes-service-factory";
import type { ListarNotificacoesRequest } from "@/shared/interfaces/http/notificacoes/notificacao";

const listarNotificacoesService = makeListarNotificacoesServiceFactory();

/** Prefixo das consultas de notificações: enviar invalida a lista. */
const NOTIFICACOES_QUERY_KEY = ["notificacoes"] as const;

// Erro vira toast no QueryCache (src/shared/data/infra/query-client.ts).
// `enabled`: o admin só busca depois de escolher a empresa.
const useNotificacoes = (params: ListarNotificacoesRequest, enabled: boolean) =>
  useQuery({
    queryKey: [...NOTIFICACOES_QUERY_KEY, "lista", params],
    queryFn: () => listarNotificacoesService.execute(params),
    placeholderData: keepPreviousData,
    enabled,
  });

/**
 * EXPORTS
 */
export { NOTIFICACOES_QUERY_KEY, useNotificacoes };
