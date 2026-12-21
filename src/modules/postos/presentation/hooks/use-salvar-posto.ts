/**
 * IMPORTS
 */
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { SalvarPostoParams } from "@/modules/postos/domain/use-cases/salvar-posto.service";
import { makeSalvarPostoServiceFactory } from "@/modules/postos/factories/make-postos-service-factory";
import { showErrorToast } from "@/shared/utils/toast";
import { POSTOS_QUERY_KEY } from "./use-postos";

const salvarPostoService = makeSalvarPostoServiceFactory();

// 409 (CNPJ já usado) e 422 (CEP/UF inválidos) chegam com a mensagem do backend.
const useSalvarPosto = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["postos", "salvar"],
    mutationFn: (params: SalvarPostoParams) => salvarPostoService.execute(params),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: POSTOS_QUERY_KEY }),
    onError: showErrorToast,
  });
};

/**
 * EXPORTS
 */
export { useSalvarPosto };
