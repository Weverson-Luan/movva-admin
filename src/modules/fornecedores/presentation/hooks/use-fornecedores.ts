/**
 * IMPORTS
 */
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { makeListarFornecedoresServiceFactory } from "@/modules/fornecedores/factories/make-fornecedores-service-factory";
import type { ListarFornecedoresDaEmpresaRequest } from "@/shared/interfaces/http/fornecedores/fornecedor";

const listarFornecedoresService = makeListarFornecedoresServiceFactory();

/** Prefixo das consultas de fornecedores: salvar ou ativar invalida a lista e o detalhe. */
const FORNECEDORES_QUERY_KEY = ["fornecedores"] as const;

// Erro vira toast no QueryCache (src/shared/data/infra/query-client.ts).
// Trocando de página, a anterior fica na tela até a nova chegar. `enabled`: o admin só busca
// depois de escolher a empresa.
const useFornecedores = (params: ListarFornecedoresDaEmpresaRequest, enabled: boolean) =>
  useQuery({
    queryKey: [...FORNECEDORES_QUERY_KEY, "lista", params],
    queryFn: () => listarFornecedoresService.execute(params),
    placeholderData: keepPreviousData,
    enabled,
  });

/**
 * EXPORTS
 */
export { FORNECEDORES_QUERY_KEY, useFornecedores };
