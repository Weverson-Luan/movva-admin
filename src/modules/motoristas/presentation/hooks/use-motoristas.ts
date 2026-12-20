/**
 * IMPORTS
 */
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { makeListarMotoristasServiceFactory } from "@/modules/motoristas/factories/make-motoristas-service-factory";
import type { ListarMotoristasRequest } from "@/shared/interfaces/http/motoristas/motorista";

const listarMotoristasService = makeListarMotoristasServiceFactory();

/** Prefixo das consultas de motoristas: o cadastro invalida todas as páginas. */
const MOTORISTAS_QUERY_KEY = ["motoristas"] as const;

// Erro vira toast no QueryCache (src/shared/data/infra/query-client.ts).
// Trocando de página, a anterior fica na tela até a nova chegar.
const useMotoristas = (params: ListarMotoristasRequest) =>
  useQuery({
    queryKey: [...MOTORISTAS_QUERY_KEY, "lista", params],
    queryFn: () => listarMotoristasService.execute(params),
    placeholderData: keepPreviousData,
  });

/**
 * EXPORTS
 */
export { MOTORISTAS_QUERY_KEY, useMotoristas };
