/**
 * IMPORTS
 */
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { DefinirTipoManutencaoDaEmpresaParams } from "@/modules/tipos-manutencao/domain/use-cases/definir-tipo-manutencao-da-empresa.service";
import { makeDefinirTipoManutencaoDaEmpresaServiceFactory } from "@/modules/tipos-manutencao/factories/make-tipos-manutencao-service-factory";
import { showErrorToast, showSuccessToast } from "@/shared/utils/toast";
import { tiposManutencaoDaEmpresaQueryKey } from "./use-tipos-manutencao-da-empresa";

const definirTipoManutencaoDaEmpresaService = makeDefinirTipoManutencaoDaEmpresaServiceFactory();

// Liga ou desliga e recarrega a lista da empresa. Recarrega também no erro: mostra o que ficou.
const useDefinirTipoManutencaoDaEmpresa = (empresaId?: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["tipos-manutencao", "definir-na-empresa", empresaId ?? "propria"],
    mutationFn: (dados: DefinirTipoManutencaoDaEmpresaParams) => definirTipoManutencaoDaEmpresaService.execute(dados),
    onSuccess: (tipo) => {
      showSuccessToast(
        tipo.ativoNaEmpresa
          ? `${tipo.nome} liberado para os motoristas.`
          : `${tipo.nome} desligado para os motoristas.`,
      );
    },
    onError: showErrorToast,
    onSettled: () => queryClient.invalidateQueries({ queryKey: tiposManutencaoDaEmpresaQueryKey(empresaId) }),
  });
};

/**
 * EXPORTS
 */
export { useDefinirTipoManutencaoDaEmpresa };
