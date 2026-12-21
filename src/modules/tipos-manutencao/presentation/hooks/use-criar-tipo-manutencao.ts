/**
 * IMPORTS
 */
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { CriarTipoManutencaoEntrada } from "@/modules/tipos-manutencao/domain/use-cases/criar-tipo-manutencao.service";
import { makeCriarTipoManutencaoServiceFactory } from "@/modules/tipos-manutencao/factories/make-tipos-manutencao-service-factory";
import { showErrorToast } from "@/shared/utils/toast";

const criarTipoManutencaoService = makeCriarTipoManutencaoServiceFactory();

// 409 (nome que a empresa já vê) chega com a mensagem do backend.
// Criou: as listas de tipos (de qualquer empresa) voltam a ser buscadas.
const useCriarTipoManutencao = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["tipos-manutencao", "criar"],
    mutationFn: (dados: CriarTipoManutencaoEntrada) => criarTipoManutencaoService.execute(dados),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tipos-manutencao"] }),
    onError: showErrorToast,
  });
};

/**
 * EXPORTS
 */
export { useCriarTipoManutencao };
