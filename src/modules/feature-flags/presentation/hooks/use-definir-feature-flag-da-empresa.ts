/**
 * IMPORTS
 */
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { nomeDaFeatureFlag } from "@/modules/feature-flags/domain/rules/nome-da-feature-flag";
import type { DefinirFeatureFlagDaEmpresaParams } from "@/modules/feature-flags/domain/use-cases/definir-feature-flag-da-empresa.service";
import { makeDefinirFeatureFlagDaEmpresaServiceFactory } from "@/modules/feature-flags/factories/make-feature-flags-service-factory";
import { showErrorToast, showSuccessToast } from "@/shared/utils/toast";
import { featureFlagsDaEmpresaQueryKey } from "./use-feature-flags-da-empresa";
import { MOTORISTAS_DA_FEATURE_FLAG_QUERY_KEY } from "./use-motoristas-da-feature-flag";

const definirFeatureFlagDaEmpresaService = makeDefinirFeatureFlagDaEmpresaServiceFactory();

// Liga ou desliga e recarrega a lista da empresa. Recarrega também no erro: mostra o que ficou.
const useDefinirFeatureFlagDaEmpresa = (empresaId?: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["feature-flags", "definir-na-empresa", empresaId ?? "propria"],
    mutationFn: (dados: DefinirFeatureFlagDaEmpresaParams) => definirFeatureFlagDaEmpresaService.execute(dados),
    onSuccess: (featureFlag) => {
      showSuccessToast(
        featureFlag.ativoNaEmpresa
          ? `${nomeDaFeatureFlag(featureFlag)} ligada para os motoristas.`
          : `${nomeDaFeatureFlag(featureFlag)} desligada para os motoristas.`,
      );
    },
    onError: showErrorToast,
    // A tela dos motoristas também mostra o valor da empresa.
    onSettled: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: featureFlagsDaEmpresaQueryKey(empresaId) }),
        queryClient.invalidateQueries({ queryKey: MOTORISTAS_DA_FEATURE_FLAG_QUERY_KEY }),
      ]),
  });
};

/**
 * EXPORTS
 */
export { useDefinirFeatureFlagDaEmpresa };
