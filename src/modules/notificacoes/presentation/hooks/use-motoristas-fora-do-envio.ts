/**
 * IMPORTS
 */
import { useQuery } from "@tanstack/react-query";
import { makeListarMotoristasForaDoEnvioServiceFactory } from "@/modules/notificacoes/factories/make-notificacoes-service-factory";
import { NOTIFICACOES_QUERY_KEY } from "./use-notificacoes";

const listarMotoristasForaDoEnvioService = makeListarMotoristasForaDoEnvioServiceFactory();

// Erro (404, rede) vira toast no QueryCache. `enabled`: só depois que a notificação carregou.
const useMotoristasForaDoEnvio = (notificacaoId: string, enabled: boolean) =>
  useQuery({
    queryKey: [...NOTIFICACOES_QUERY_KEY, "fora-do-envio", notificacaoId],
    queryFn: () => listarMotoristasForaDoEnvioService.execute(notificacaoId),
    enabled,
  });

/**
 * EXPORTS
 */
export { useMotoristasForaDoEnvio };
