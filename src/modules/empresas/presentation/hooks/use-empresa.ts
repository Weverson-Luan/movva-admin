/**
 * IMPORTS
 */
import { useQuery } from "@tanstack/react-query";
import { makeBuscarEmpresaServiceFactory } from "@/modules/empresas/factories/make-empresas-service-factory";

const buscarEmpresaService = makeBuscarEmpresaServiceFactory();

// Erro vira toast no QueryCache (src/shared/data/infra/query-client.ts). Sem id, não busca.
const useEmpresa = (id: string | null) =>
  useQuery({
    queryKey: ["empresas", "detalhe", id],
    queryFn: () => buscarEmpresaService.execute(id as string),
    enabled: id !== null,
  });

/**
 * EXPORTS
 */
export { useEmpresa };
