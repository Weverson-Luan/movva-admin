/**
 * IMPORTS
 */
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { DefinirFeatureFlagDoMotoristaParams } from "@/modules/feature-flags/domain/use-cases/definir-feature-flag-do-motorista.service";
import { makeDefinirFeatureFlagDoMotoristaServiceFactory } from "@/modules/feature-flags/factories/make-feature-flags-service-factory";
import { showErrorToast } from "@/shared/utils/toast";
import { MOTORISTAS_DA_FEATURE_FLAG_QUERY_KEY } from "./use-motoristas-da-feature-flag";

const definirFeatureFlagDoMotoristaService = makeDefinirFeatureFlagDoMotoristaServiceFactory();

// Muda o valor de um motorista e recarrega a lista. Recarrega também no erro: mostra o que ficou.
const useDefinirFeatureFlagDoMotorista = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["feature-flags", "definir-no-motorista"],
    mutationFn: (dados: DefinirFeatureFlagDoMotoristaParams) => definirFeatureFlagDoMotoristaService.execute(dados),
    onError: showErrorToast,
    onSettled: () => queryClient.invalidateQueries({ queryKey: MOTORISTAS_DA_FEATURE_FLAG_QUERY_KEY }),
  });
};

/**
 * EXPORTS
 */
export { useDefinirFeatureFlagDoMotorista };
