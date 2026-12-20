/**
 * IMPORTS
 */
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { makeSairServiceFactory } from "@/modules/auth/factories/make-auth-service-factory";
import { useSessionStore } from "@/shared/data/store/session/session-store";

const sairService = makeSairServiceFactory();

// Sair sempre limpa a sessão local, mesmo se a API falhar (token já vencido, sem rede):
// o gestor pediu para sair e não deve ficar preso logado. Por isso sem toast de erro aqui.
const useSair = () => {
  const queryClient = useQueryClient();
  const encerrarSessao = useSessionStore((state) => state.encerrarSessao);

  return useMutation({
    mutationKey: ["auth", "sair"],
    // Sem token de renovação não há o que revogar na API: só limpa o local.
    mutationFn: async (tokenRenovacao: string | null) => {
      if (tokenRenovacao) await sairService.execute({ tokenRenovacao });
    },
    onSettled: () => {
      encerrarSessao();
      queryClient.clear();
    },
  });
};

/**
 * EXPORTS
 */
export { useSair };
