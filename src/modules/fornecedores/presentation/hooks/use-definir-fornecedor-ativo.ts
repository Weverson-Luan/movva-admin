/**
 * IMPORTS
 */
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { DefinirFornecedorAtivoParams } from "@/modules/fornecedores/domain/use-cases/definir-fornecedor-ativo.service";
import { makeDefinirFornecedorAtivoServiceFactory } from "@/modules/fornecedores/factories/make-fornecedores-service-factory";
import { showErrorToast, showSuccessToast } from "@/shared/utils/toast";
import { FORNECEDORES_QUERY_KEY } from "./use-fornecedores";

const definirFornecedorAtivoService = makeDefinirFornecedorAtivoServiceFactory();

// Ativa ou desativa e recarrega a lista. Recarrega também no erro: mostra o que ficou.
const useDefinirFornecedorAtivo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["fornecedores", "definir-ativo"],
    mutationFn: (dados: DefinirFornecedorAtivoParams) => definirFornecedorAtivoService.execute(dados),
    onSuccess: (fornecedor) => {
      const nome = fornecedor.nomeFantasia ?? fornecedor.razaoSocial ?? "Fornecedor";
      showSuccessToast(fornecedor.ativo ? `${nome} liberado para os motoristas.` : `${nome} desativado.`);
    },
    onError: showErrorToast,
    onSettled: () => queryClient.invalidateQueries({ queryKey: FORNECEDORES_QUERY_KEY }),
  });
};

/**
 * EXPORTS
 */
export { useDefinirFornecedorAtivo };
