/**
 * IMPORTS
 */
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { CriarTipoAtividadeEntrada } from "@/modules/tipos-atividades/domain/use-cases/criar-tipo-atividade.service";
import { makeCriarTipoAtividadeServiceFactory } from "@/modules/tipos-atividades/factories/make-tipos-atividades-service-factory";
import { showErrorToast } from "@/shared/utils/toast";

const criarTipoAtividadeService = makeCriarTipoAtividadeServiceFactory();

// 409 (nome que gera um identificador já usado) chega com a mensagem do backend.
// Criou: as listas de tipos (de qualquer empresa) voltam a ser buscadas.
const useCriarTipoAtividade = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["tipos-atividades", "criar"],
    mutationFn: (dados: CriarTipoAtividadeEntrada) => criarTipoAtividadeService.execute(dados),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tipos-atividades"] }),
    onError: showErrorToast,
  });
};

/**
 * EXPORTS
 */
export { useCriarTipoAtividade };
