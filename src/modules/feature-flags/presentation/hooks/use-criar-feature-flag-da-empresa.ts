/**
 * IMPORTS
 */
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { CriarFeatureFlagDaEmpresaParams } from "@/modules/feature-flags/domain/use-cases/criar-feature-flag-da-empresa.service";
import { makeCriarFeatureFlagDaEmpresaServiceFactory } from "@/modules/feature-flags/factories/make-feature-flags-service-factory";
import { showErrorToast } from "@/shared/utils/toast";

const criarFeatureFlagDaEmpresaService = makeCriarFeatureFlagDaEmpresaServiceFactory();

// 409 (chave que a empresa já tem) chega com a mensagem do backend.
// Criou: as listas de funcionalidades voltam a ser buscadas.
const useCriarFeatureFlagDaEmpresa = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["feature-flags", "criar-na-empresa"],
    mutationFn: (dados: CriarFeatureFlagDaEmpresaParams) => criarFeatureFlagDaEmpresaService.execute(dados),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["feature-flags"] }),
    onError: showErrorToast,
  });
};

/**
 * EXPORTS
 */
export { useCriarFeatureFlagDaEmpresa };
