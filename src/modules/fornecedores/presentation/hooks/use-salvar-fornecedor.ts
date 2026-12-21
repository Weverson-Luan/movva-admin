/**
 * IMPORTS
 */
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { SalvarFornecedorParams } from "@/modules/fornecedores/domain/use-cases/salvar-fornecedor.service";
import { makeSalvarFornecedorServiceFactory } from "@/modules/fornecedores/factories/make-fornecedores-service-factory";
import { showErrorToast } from "@/shared/utils/toast";
import { FORNECEDORES_QUERY_KEY } from "./use-fornecedores";

const salvarFornecedorService = makeSalvarFornecedorServiceFactory();

// 409 (CNPJ já usado na empresa) e 422 (CEP/UF inválidos) chegam com a mensagem do backend.
const useSalvarFornecedor = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["fornecedores", "salvar"],
    mutationFn: (params: SalvarFornecedorParams) => salvarFornecedorService.execute(params),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: FORNECEDORES_QUERY_KEY }),
    onError: showErrorToast,
  });
};

/**
 * EXPORTS
 */
export { useSalvarFornecedor };
