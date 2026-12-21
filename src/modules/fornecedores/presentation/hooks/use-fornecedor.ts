/**
 * IMPORTS
 */
import { useQuery } from "@tanstack/react-query";
import { makeBuscarFornecedorServiceFactory } from "@/modules/fornecedores/factories/make-fornecedores-service-factory";
import { FORNECEDORES_QUERY_KEY } from "./use-fornecedores";

const buscarFornecedorService = makeBuscarFornecedorServiceFactory();

// Erro (ex.: 404) vira toast no QueryCache. Sem id (fornecedor novo), não busca.
const useFornecedor = (fornecedorId: string | null) =>
  useQuery({
    queryKey: [...FORNECEDORES_QUERY_KEY, "detalhe", fornecedorId],
    queryFn: () => buscarFornecedorService.execute(fornecedorId as string),
    enabled: fornecedorId !== null,
  });

/**
 * EXPORTS
 */
export { useFornecedor };
