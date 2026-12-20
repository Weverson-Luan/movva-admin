/**
 * IMPORTS
 */
import { useQuery } from "@tanstack/react-query";
import { makeListarEmpresasAtivasServiceFactory } from "@/modules/empresas/factories/make-empresas-service-factory";

const listarEmpresasAtivasService = makeListarEmpresasAtivasServiceFactory();

// Erro vira toast no QueryCache (src/shared/data/infra/query-client.ts).
// `enabled`: só busca quando a tela precisa escolher a empresa.
const useEmpresasAtivas = (enabled: boolean) =>
  useQuery({
    queryKey: ["empresas", "ativas"],
    queryFn: () => listarEmpresasAtivasService.execute(),
    enabled,
  });

/**
 * EXPORTS
 */
export { useEmpresasAtivas };
