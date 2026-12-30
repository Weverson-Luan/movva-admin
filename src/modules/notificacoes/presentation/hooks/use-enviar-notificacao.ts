/**
 * IMPORTS
 */
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { EnviarNotificacaoParams } from "@/modules/notificacoes/domain/use-cases/enviar-notificacao.service";
import { makeEnviarNotificacaoServiceFactory } from "@/modules/notificacoes/factories/make-notificacoes-service-factory";
import { showErrorToast } from "@/shared/utils/toast";
import { NOTIFICACOES_QUERY_KEY } from "./use-notificacoes";

const enviarNotificacaoService = makeEnviarNotificacaoServiceFactory();

// 422 (formato não aceito, motorista inativo) chega com a mensagem do backend.
const useEnviarNotificacao = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["notificacoes", "enviar"],
    mutationFn: (dados: EnviarNotificacaoParams) => enviarNotificacaoService.execute(dados),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: NOTIFICACOES_QUERY_KEY }),
    onError: showErrorToast,
  });
};

/**
 * EXPORTS
 */
export { useEnviarNotificacao };
