/**
 * IMPORTS
 */
import { useQuery } from "@tanstack/react-query";
import { makeBuscarNotificacaoServiceFactory } from "@/modules/notificacoes/factories/make-notificacoes-service-factory";
import { NOTIFICACOES_QUERY_KEY } from "./use-notificacoes";

const buscarNotificacaoService = makeBuscarNotificacaoServiceFactory();

// Erro (404, rede) vira toast no QueryCache.
const useNotificacao = (notificacaoId: string) =>
  useQuery({
    queryKey: [...NOTIFICACOES_QUERY_KEY, "detalhe", notificacaoId],
    queryFn: () => buscarNotificacaoService.execute(notificacaoId),
    enabled: Boolean(notificacaoId),
  });

/**
 * EXPORTS
 */
export { useNotificacao };
