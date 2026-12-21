/**
 * IMPORTS
 */
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { DefinirPostoAtivoParams } from "@/modules/postos/domain/use-cases/definir-posto-ativo.service";
import { makeDefinirPostoAtivoServiceFactory } from "@/modules/postos/factories/make-postos-service-factory";
import { showErrorToast, showSuccessToast } from "@/shared/utils/toast";
import { POSTOS_QUERY_KEY } from "./use-postos";

const definirPostoAtivoService = makeDefinirPostoAtivoServiceFactory();

// Ativa ou desativa e recarrega a lista. Recarrega também no erro: mostra o que ficou.
const useDefinirPostoAtivo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["postos", "definir-ativo"],
    mutationFn: (dados: DefinirPostoAtivoParams) => definirPostoAtivoService.execute(dados),
    onSuccess: (posto) => {
      showSuccessToast(
        posto.ativo ? `${posto.nomeFantasia} liberado para os motoristas.` : `${posto.nomeFantasia} desativado.`,
      );
    },
    onError: showErrorToast,
    onSettled: () => queryClient.invalidateQueries({ queryKey: POSTOS_QUERY_KEY }),
  });
};

/**
 * EXPORTS
 */
export { useDefinirPostoAtivo };
