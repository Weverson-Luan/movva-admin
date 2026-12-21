/**
 * IMPORTS
 */
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { CriarCombustivelEntrada } from "@/modules/combustiveis/domain/use-cases/criar-combustivel.service";
import { makeCriarCombustivelServiceFactory } from "@/modules/combustiveis/factories/make-combustiveis-service-factory";
import { showErrorToast } from "@/shared/utils/toast";
import { COMBUSTIVEIS_QUERY_KEY } from "./use-combustiveis";

const criarCombustivelService = makeCriarCombustivelServiceFactory();

// 409 (nome que gera um identificador já usado) chega com a mensagem do backend.
const useCriarCombustivel = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["combustiveis", "criar"],
    mutationFn: (dados: CriarCombustivelEntrada) => criarCombustivelService.execute(dados),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: COMBUSTIVEIS_QUERY_KEY }),
    onError: showErrorToast,
  });
};

/**
 * EXPORTS
 */
export { useCriarCombustivel };
