/**
 * IMPORTS
 */
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { ReenviarNotificacaoParams } from "@/modules/notificacoes/domain/use-cases/reenviar-notificacao.service";
import { makeReenviarNotificacaoServiceFactory } from "@/modules/notificacoes/factories/make-notificacoes-service-factory";
import { showErrorToast } from "@/shared/utils/toast";
import { NOTIFICACOES_QUERY_KEY } from "./use-notificacoes";

const reenviarNotificacaoService = makeReenviarNotificacaoServiceFactory();

// No erro também atualiza: 409 e 422 dizem que a lista de quem ficou de fora mudou.
const useReenviarNotificacao = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["notificacoes", "reenviar"],
    mutationFn: (dados: ReenviarNotificacaoParams) => reenviarNotificacaoService.execute(dados),
    onSettled: () => queryClient.invalidateQueries({ queryKey: NOTIFICACOES_QUERY_KEY }),
    onError: showErrorToast,
  });
};

/**
 * EXPORTS
 */
export { useReenviarNotificacao };
