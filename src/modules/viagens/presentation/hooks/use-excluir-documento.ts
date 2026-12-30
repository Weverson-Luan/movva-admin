/**
 * IMPORTS
 */
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { ExcluirDocumentoViagemParams } from "@/modules/viagens/domain/use-cases/excluir-documento-viagem.service";
import { makeExcluirDocumentoViagemServiceFactory } from "@/modules/viagens/factories/make-viagens-service-factory";
import { showErrorToast, showSuccessToast } from "@/shared/utils/toast";
import { VIAGENS_QUERY_KEY } from "./use-viagens";

const excluirDocumentoViagemService = makeExcluirDocumentoViagemServiceFactory();

// A chave excluída pode ser anexada de novo.
const useExcluirDocumento = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["viagens", "excluir-documento"],
    mutationFn: (dados: ExcluirDocumentoViagemParams) => excluirDocumentoViagemService.execute(dados),
    onSuccess: () => {
      showSuccessToast("Documento excluído da viagem.");
      return queryClient.invalidateQueries({ queryKey: VIAGENS_QUERY_KEY });
    },
    onError: showErrorToast,
  });
};

/**
 * EXPORTS
 */
export { useExcluirDocumento };
