/**
 * IMPORTS
 */
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { makeCancelarViagemServiceFactory } from "@/modules/viagens/factories/make-viagens-service-factory";
import { showErrorToast, showSuccessToast } from "@/shared/utils/toast";
import { VIAGENS_QUERY_KEY } from "./use-viagens";

const cancelarViagemService = makeCancelarViagemServiceFactory();

// Só a lista é recarregada: cancelada, a viagem responde 404 no detalhe, e quem chama sai dele.
const useCancelarViagem = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["viagens", "cancelar"],
    mutationFn: (viagemId: string) => cancelarViagemService.execute(viagemId),
    onSuccess: () => {
      showSuccessToast("Viagem cancelada. O motorista e o veículo estão livres.");
      return queryClient.invalidateQueries({ queryKey: [...VIAGENS_QUERY_KEY, "lista"] });
    },
    onError: showErrorToast,
  });
};

/**
 * EXPORTS
 */
export { useCancelarViagem };
