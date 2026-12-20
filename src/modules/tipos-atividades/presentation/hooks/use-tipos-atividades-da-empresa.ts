/**
 * IMPORTS
 */
import { useQuery } from "@tanstack/react-query";
import { makeListarTiposAtividadesDaEmpresaServiceFactory } from "@/modules/tipos-atividades/factories/make-tipos-atividades-service-factory";

const listarTiposAtividadesDaEmpresaService = makeListarTiposAtividadesDaEmpresaServiceFactory();

/** Chave da lista: o gestor usa "propria" (o backend resolve a empresa pela sessão). */
const tiposAtividadesDaEmpresaQueryKey = (empresaId?: string) =>
  ["tipos-atividades", "empresa", empresaId ?? "propria"] as const;

// Erro vira toast no QueryCache (src/shared/data/infra/query-client.ts).
// `enabled`: o admin só busca depois de escolher a empresa.
const useTiposAtividadesDaEmpresa = (empresaId: string | undefined, enabled: boolean) =>
  useQuery({
    queryKey: tiposAtividadesDaEmpresaQueryKey(empresaId),
    queryFn: () => listarTiposAtividadesDaEmpresaService.execute(empresaId),
    enabled,
  });

/**
 * EXPORTS
 */
export { tiposAtividadesDaEmpresaQueryKey, useTiposAtividadesDaEmpresa };
