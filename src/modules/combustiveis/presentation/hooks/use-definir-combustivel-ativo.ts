/**
 * IMPORTS
 */
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { DefinirCombustivelAtivoParams } from "@/modules/combustiveis/domain/use-cases/definir-combustivel-ativo.service";
import { makeDefinirCombustivelAtivoServiceFactory } from "@/modules/combustiveis/factories/make-combustiveis-service-factory";
import { showErrorToast, showSuccessToast } from "@/shared/utils/toast";
import { COMBUSTIVEIS_QUERY_KEY } from "./use-combustiveis";

const definirCombustivelAtivoService = makeDefinirCombustivelAtivoServiceFactory();

// Ativa ou desativa e recarrega a lista. Recarrega também no erro: mostra o que ficou.
const useDefinirCombustivelAtivo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["combustiveis", "definir-ativo"],
    mutationFn: (dados: DefinirCombustivelAtivoParams) => definirCombustivelAtivoService.execute(dados),
    onSuccess: (combustivel) => {
      showSuccessToast(
        combustivel.ativo
          ? `${combustivel.nome} liberado para os motoristas.`
          : `${combustivel.nome} desativado para os motoristas.`,
      );
    },
    onError: showErrorToast,
    onSettled: () => queryClient.invalidateQueries({ queryKey: COMBUSTIVEIS_QUERY_KEY }),
  });
};

/**
 * EXPORTS
 */
export { useDefinirCombustivelAtivo };
