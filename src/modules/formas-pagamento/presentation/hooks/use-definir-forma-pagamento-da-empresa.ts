/**
 * IMPORTS
 */
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { DefinirFormaPagamentoDaEmpresaParams } from "@/modules/formas-pagamento/domain/use-cases/definir-forma-pagamento-da-empresa.service";
import { makeDefinirFormaPagamentoDaEmpresaServiceFactory } from "@/modules/formas-pagamento/factories/make-formas-pagamento-service-factory";
import { showErrorToast, showSuccessToast } from "@/shared/utils/toast";
import { formasPagamentoDaEmpresaQueryKey } from "./use-formas-pagamento-da-empresa";

const definirFormaPagamentoDaEmpresaService = makeDefinirFormaPagamentoDaEmpresaServiceFactory();

// Libera ou bloqueia e recarrega a lista da empresa. Recarrega também no erro: mostra o que ficou.
const useDefinirFormaPagamentoDaEmpresa = (empresaId?: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["formas-pagamento", "definir-na-empresa", empresaId ?? "propria"],
    mutationFn: (dados: DefinirFormaPagamentoDaEmpresaParams) => definirFormaPagamentoDaEmpresaService.execute(dados),
    onSuccess: (forma) => {
      showSuccessToast(
        forma.ativo ? `${forma.nome} liberada para os motoristas.` : `${forma.nome} desativada para os motoristas.`,
      );
    },
    onError: showErrorToast,
    onSettled: () => queryClient.invalidateQueries({ queryKey: formasPagamentoDaEmpresaQueryKey(empresaId) }),
  });
};

/**
 * EXPORTS
 */
export { useDefinirFormaPagamentoDaEmpresa };
