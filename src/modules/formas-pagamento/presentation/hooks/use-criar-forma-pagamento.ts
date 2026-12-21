/**
 * IMPORTS
 */
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { CriarFormaPagamentoEntrada } from "@/modules/formas-pagamento/domain/use-cases/criar-forma-pagamento.service";
import { makeCriarFormaPagamentoServiceFactory } from "@/modules/formas-pagamento/factories/make-formas-pagamento-service-factory";
import { showErrorToast } from "@/shared/utils/toast";

const criarFormaPagamentoService = makeCriarFormaPagamentoServiceFactory();

// 409 (nome que a empresa já tem) chega com a mensagem do backend.
// Criou: as listas de formas (de qualquer empresa) voltam a ser buscadas.
const useCriarFormaPagamento = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["formas-pagamento", "criar"],
    mutationFn: (dados: CriarFormaPagamentoEntrada) => criarFormaPagamentoService.execute(dados),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["formas-pagamento"] }),
    onError: showErrorToast,
  });
};

/**
 * EXPORTS
 */
export { useCriarFormaPagamento };
