/**
 * IMPORTS
 */
import { useQuery } from "@tanstack/react-query";
import { makeListarFormasPagamentoDaEmpresaServiceFactory } from "@/modules/formas-pagamento/factories/make-formas-pagamento-service-factory";

const listarFormasPagamentoDaEmpresaService = makeListarFormasPagamentoDaEmpresaServiceFactory();

/** Chave da lista: o gestor usa "propria" (o backend resolve a empresa pela sessão). */
const formasPagamentoDaEmpresaQueryKey = (empresaId?: string) =>
  ["formas-pagamento", "empresa", empresaId ?? "propria"] as const;

// Erro vira toast no QueryCache (src/shared/data/infra/query-client.ts).
// `enabled`: o admin só busca depois de escolher a empresa.
const useFormasPagamentoDaEmpresa = (empresaId: string | undefined, enabled: boolean) =>
  useQuery({
    queryKey: formasPagamentoDaEmpresaQueryKey(empresaId),
    queryFn: () => listarFormasPagamentoDaEmpresaService.execute(empresaId),
    enabled,
  });

/**
 * EXPORTS
 */
export { formasPagamentoDaEmpresaQueryKey, useFormasPagamentoDaEmpresa };
