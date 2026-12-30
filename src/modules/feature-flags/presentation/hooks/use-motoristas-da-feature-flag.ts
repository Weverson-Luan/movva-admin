/**
 * IMPORTS
 */
import { useQuery } from "@tanstack/react-query";
import { makeListarMotoristasDaFeatureFlagServiceFactory } from "@/modules/feature-flags/factories/make-feature-flags-service-factory";

const listarMotoristasDaFeatureFlagService = makeListarMotoristasDaFeatureFlagServiceFactory();

/** Prefixo comum a todas as funcionalidades e empresas. */
const MOTORISTAS_DA_FEATURE_FLAG_QUERY_KEY = ["feature-flags", "motoristas"] as const;

// Erro vira toast no QueryCache (src/shared/data/infra/query-client.ts).
// `enabled`: o admin só busca com a empresa na URL.
const useMotoristasDaFeatureFlag = (featureFlagId: string, empresaId: string | undefined, enabled: boolean) =>
  useQuery({
    queryKey: [...MOTORISTAS_DA_FEATURE_FLAG_QUERY_KEY, featureFlagId, empresaId ?? "propria"],
    queryFn: () => listarMotoristasDaFeatureFlagService.execute(featureFlagId, empresaId),
    enabled,
  });

/**
 * EXPORTS
 */
export { MOTORISTAS_DA_FEATURE_FLAG_QUERY_KEY, useMotoristasDaFeatureFlag };
