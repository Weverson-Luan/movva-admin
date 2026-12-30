/**
 * IMPORTS
 */
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { AnexarDocumentoViagemParams } from "@/modules/viagens/domain/use-cases/anexar-documento-viagem.service";
import { makeAnexarDocumentoViagemServiceFactory } from "@/modules/viagens/factories/make-viagens-service-factory";
import { showErrorToast, showSuccessToast } from "@/shared/utils/toast";
import { VIAGENS_QUERY_KEY } from "./use-viagens";

const anexarDocumentoViagemService = makeAnexarDocumentoViagemServiceFactory();

// 409 (chave já anexada) e 422 (não é PDF) chegam com a mensagem do backend.
const useAnexarDocumento = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["viagens", "anexar-documento"],
    mutationFn: (dados: AnexarDocumentoViagemParams) => anexarDocumentoViagemService.execute(dados),
    onSuccess: () => {
      showSuccessToast("Documento anexado. O motorista recebe na próxima atualização do app.");
      return queryClient.invalidateQueries({ queryKey: VIAGENS_QUERY_KEY });
    },
    onError: showErrorToast,
  });
};

/**
 * EXPORTS
 */
export { useAnexarDocumento };
