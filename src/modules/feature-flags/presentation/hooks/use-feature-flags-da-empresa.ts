/**
 * IMPORTS
 */
import { useQuery } from "@tanstack/react-query";
import { makeListarFeatureFlagsDaEmpresaServiceFactory } from "@/modules/feature-flags/factories/make-feature-flags-service-factory";

const listarFeatureFlagsDaEmpresaService = makeListarFeatureFlagsDaEmpresaServiceFactory();

/** Chave da lista: o gestor usa "propria" (o backend resolve a empresa pela sessão). */
const featureFlagsDaEmpresaQueryKey = (empresaId?: string) =>
  ["feature-flags", "empresa", empresaId ?? "propria"] as const;

// Erro vira toast no QueryCache (src/shared/data/infra/query-client.ts).
// `enabled`: o admin só busca depois de escolher a empresa.
const useFeatureFlagsDaEmpresa = (empresaId: string | undefined, enabled: boolean) =>
  useQuery({
    queryKey: featureFlagsDaEmpresaQueryKey(empresaId),
    queryFn: () => listarFeatureFlagsDaEmpresaService.execute(empresaId),
    enabled,
  });

/**
 * EXPORTS
 */
export { featureFlagsDaEmpresaQueryKey, useFeatureFlagsDaEmpresa };
