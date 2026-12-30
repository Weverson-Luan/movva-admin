/**
 * IMPORTS
 */
import { useQuery } from "@tanstack/react-query";
import { makeListarVeiculosAtivosServiceFactory } from "@/modules/veiculos/factories/make-veiculos-service-factory";

const listarVeiculosAtivosService = makeListarVeiculosAtivosServiceFactory();

// Erro vira toast no QueryCache. `enabled`: o admin só busca depois de escolher a empresa.
const useVeiculosAtivos = (empresaId: string | undefined, enabled: boolean) =>
  useQuery({
    queryKey: ["veiculos", "ativos", empresaId],
    queryFn: () => listarVeiculosAtivosService.execute(empresaId),
    enabled,
  });

/**
 * EXPORTS
 */
export { useVeiculosAtivos };
