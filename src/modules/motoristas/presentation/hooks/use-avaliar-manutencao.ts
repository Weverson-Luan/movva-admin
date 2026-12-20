/**
 * IMPORTS
 */
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { AvaliarManutencaoParams } from "@/modules/motoristas/domain/use-cases/avaliar-manutencao.service";
import { makeAvaliarManutencaoServiceFactory } from "@/modules/motoristas/factories/make-historico-motorista-service-factory";
import { showErrorToast, showSuccessToast } from "@/shared/utils/toast";
import { historicoListaQueryKey } from "./use-historico-motorista";

const avaliarManutencaoService = makeAvaliarManutencaoServiceFactory();

// Aprova ou reprova e recarrega as manutenções do motorista (todas as páginas). Recarrega também no
// erro: o 409 (outro gestor avaliou antes) mostra a situação que ficou.
const useAvaliarManutencao = (motoristaId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["motoristas", "avaliar-manutencao", motoristaId],
    mutationFn: (dados: AvaliarManutencaoParams) => avaliarManutencaoService.execute(dados),
    onSuccess: (_manutencao, { aprovada }) => {
      showSuccessToast(aprovada ? "Manutenção aprovada." : "Manutenção reprovada.");
    },
    onError: showErrorToast,
    onSettled: () => queryClient.invalidateQueries({ queryKey: historicoListaQueryKey(motoristaId, "manutencoes") }),
  });
};

/**
 * EXPORTS
 */
export { useAvaliarManutencao };
