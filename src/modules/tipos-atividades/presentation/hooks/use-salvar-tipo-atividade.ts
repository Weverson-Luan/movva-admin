/**
 * IMPORTS
 */
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { SalvarTipoAtividadeParams } from "@/modules/tipos-atividades/domain/use-cases/salvar-tipo-atividade.service";
import { makeSalvarTipoAtividadeServiceFactory } from "@/modules/tipos-atividades/factories/make-tipos-atividades-service-factory";
import { showErrorToast } from "@/shared/utils/toast";

const salvarTipoAtividadeService = makeSalvarTipoAtividadeServiceFactory();

// 409 (nome que gera um identificador já usado) chega com a mensagem do backend.
// Salvou: as listas (de qualquer empresa) e o detalhe voltam a ser buscados.
const useSalvarTipoAtividade = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["tipos-atividades", "salvar"],
    mutationFn: (params: SalvarTipoAtividadeParams) => salvarTipoAtividadeService.execute(params),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tipos-atividades"] }),
    onError: showErrorToast,
  });
};

/**
 * EXPORTS
 */
export { useSalvarTipoAtividade };
