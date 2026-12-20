/**
 * IMPORTS
 */
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { DefinirTipoAtividadeDaEmpresaParams } from "@/modules/tipos-atividades/domain/use-cases/definir-tipo-atividade-da-empresa.service";
import { makeDefinirTipoAtividadeDaEmpresaServiceFactory } from "@/modules/tipos-atividades/factories/make-tipos-atividades-service-factory";
import { showErrorToast, showSuccessToast } from "@/shared/utils/toast";
import { tiposAtividadesDaEmpresaQueryKey } from "./use-tipos-atividades-da-empresa";

const definirTipoAtividadeDaEmpresaService = makeDefinirTipoAtividadeDaEmpresaServiceFactory();

// Liga ou desliga e recarrega a lista da empresa. Recarrega também no erro: mostra o que ficou.
const useDefinirTipoAtividadeDaEmpresa = (empresaId?: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["tipos-atividades", "definir-na-empresa", empresaId ?? "propria"],
    mutationFn: (dados: DefinirTipoAtividadeDaEmpresaParams) => definirTipoAtividadeDaEmpresaService.execute(dados),
    onSuccess: (tipoAtividade) => {
      showSuccessToast(
        tipoAtividade.ativoNaEmpresa
          ? `${tipoAtividade.nome} liberada para os motoristas.`
          : `${tipoAtividade.nome} desativada para os motoristas.`,
      );
    },
    onError: showErrorToast,
    onSettled: () => queryClient.invalidateQueries({ queryKey: tiposAtividadesDaEmpresaQueryKey(empresaId) }),
  });
};

/**
 * EXPORTS
 */
export { useDefinirTipoAtividadeDaEmpresa };
