/**
 * IMPORTS
 */
import { useQuery } from "@tanstack/react-query";
import { makeListarMotoristasAtivosServiceFactory } from "@/modules/motoristas/factories/make-motoristas-service-factory";
import { MOTORISTAS_QUERY_KEY } from "./use-motoristas";

const listarMotoristasAtivosService = makeListarMotoristasAtivosServiceFactory();

// Erro vira toast no QueryCache. Sem empresa (admin ainda não escolheu), não busca.
const useMotoristasAtivos = (empresaId: string) =>
  useQuery({
    queryKey: [...MOTORISTAS_QUERY_KEY, "ativos", empresaId],
    queryFn: () => listarMotoristasAtivosService.execute(empresaId),
    enabled: empresaId !== "",
  });

/**
 * EXPORTS
 */
export { useMotoristasAtivos };
