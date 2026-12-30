/**
 * IMPORTS
 */
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { CriarViagemEntrada } from "@/modules/viagens/domain/use-cases/criar-viagem.service";
import { makeCriarViagemServiceFactory } from "@/modules/viagens/factories/make-viagens-service-factory";
import { showErrorToast } from "@/shared/utils/toast";
import { VIAGENS_QUERY_KEY } from "./use-viagens";

const criarViagemService = makeCriarViagemServiceFactory();

// 409 (motorista ou veículo em outra viagem, manifesto em uso) chega com a mensagem do backend.
const useCriarViagem = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["viagens", "criar"],
    mutationFn: (dados: CriarViagemEntrada) => criarViagemService.execute(dados),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: VIAGENS_QUERY_KEY }),
    onError: showErrorToast,
  });
};

/**
 * EXPORTS
 */
export { useCriarViagem };
