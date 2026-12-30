/**
 * IMPORTS
 */
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { EditarFeatureFlagDaEmpresaParams } from "@/modules/feature-flags/domain/use-cases/editar-feature-flag-da-empresa.service";
import { makeEditarFeatureFlagDaEmpresaServiceFactory } from "@/modules/feature-flags/factories/make-feature-flags-service-factory";
import { showErrorToast } from "@/shared/utils/toast";

const editarFeatureFlagDaEmpresaService = makeEditarFeatureFlagDaEmpresaServiceFactory();

// Salvou: a lista e a tela dos motoristas, que mostram o nome, voltam a ser buscadas.
const useEditarFeatureFlagDaEmpresa = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["feature-flags", "editar-na-empresa"],
    mutationFn: (dados: EditarFeatureFlagDaEmpresaParams) => editarFeatureFlagDaEmpresaService.execute(dados),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["feature-flags"] }),
    onError: showErrorToast,
  });
};

/**
 * EXPORTS
 */
export { useEditarFeatureFlagDaEmpresa };
