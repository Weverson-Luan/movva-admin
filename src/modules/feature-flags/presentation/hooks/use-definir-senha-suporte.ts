/**
 * IMPORTS
 */
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { DefinirSenhaSuporteParams } from "@/modules/feature-flags/domain/use-cases/definir-senha-suporte.service";
import { makeDefinirSenhaSuporteServiceFactory } from "@/modules/feature-flags/factories/make-feature-flags-service-factory";
import { showErrorToast, showSuccessToast } from "@/shared/utils/toast";
import { senhaSuporteQueryKey } from "./use-senha-suporte";

const definirSenhaSuporteService = makeDefinirSenhaSuporteServiceFactory();

const useDefinirSenhaSuporte = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["feature-flags", "definir-senha-suporte"],
    mutationFn: (dados: DefinirSenhaSuporteParams) => definirSenhaSuporteService.execute(dados),
    onSuccess: (senhaSuporte, { empresaId }) => {
      queryClient.setQueryData(senhaSuporteQueryKey(empresaId), senhaSuporte);
      showSuccessToast("Senha do suporte salva.");
    },
    onError: showErrorToast,
  });
};

/**
 * EXPORTS
 */
export { useDefinirSenhaSuporte };
