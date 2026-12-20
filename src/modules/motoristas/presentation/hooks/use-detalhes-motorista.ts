/**
 * IMPORTS
 */
import { useQuery } from "@tanstack/react-query";
import { makeBuscarDetalhesMotoristaServiceFactory } from "@/modules/motoristas/factories/make-motoristas-service-factory";
import { MOTORISTAS_QUERY_KEY } from "./use-motoristas";

const buscarDetalhesMotoristaService = makeBuscarDetalhesMotoristaServiceFactory();

/** Chave do detalhe de um motorista (a troca de foto grava a resposta nova aqui). */
const detalhesMotoristaQueryKey = (motoristaId: string) => [...MOTORISTAS_QUERY_KEY, "detalhes", motoristaId] as const;

// Erro (404, rede) vira toast no QueryCache (src/shared/data/infra/query-client.ts).
const useDetalhesMotorista = (motoristaId: string) =>
  useQuery({
    queryKey: detalhesMotoristaQueryKey(motoristaId),
    queryFn: () => buscarDetalhesMotoristaService.execute(motoristaId),
    enabled: Boolean(motoristaId),
  });

/**
 * EXPORTS
 */
export { detalhesMotoristaQueryKey, useDetalhesMotorista };
