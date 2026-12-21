/**
 * IMPORTS
 */
import { useQuery } from "@tanstack/react-query";
import { makeListarTiposManutencaoDaEmpresaServiceFactory } from "@/modules/tipos-manutencao/factories/make-tipos-manutencao-service-factory";

const listarTiposManutencaoDaEmpresaService = makeListarTiposManutencaoDaEmpresaServiceFactory();

/** Chave da lista: o gestor usa "propria" (o backend resolve a empresa pela sessão). */
const tiposManutencaoDaEmpresaQueryKey = (empresaId?: string) =>
  ["tipos-manutencao", "empresa", empresaId ?? "propria"] as const;

// Erro vira toast no QueryCache (src/shared/data/infra/query-client.ts).
// `enabled`: o admin só busca depois de escolher a empresa.
const useTiposManutencaoDaEmpresa = (empresaId: string | undefined, enabled: boolean) =>
  useQuery({
    queryKey: tiposManutencaoDaEmpresaQueryKey(empresaId),
    queryFn: () => listarTiposManutencaoDaEmpresaService.execute(empresaId),
    enabled,
  });

/**
 * EXPORTS
 */
export { tiposManutencaoDaEmpresaQueryKey, useTiposManutencaoDaEmpresa };
