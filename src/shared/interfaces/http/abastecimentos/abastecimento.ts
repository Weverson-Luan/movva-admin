/**
 * IMPORTS
 */
import type { PaginacaoRequest, PaginaResponse } from "@/shared/interfaces/http/api-response";

/** Abastecimento como a API devolve (contrato `Abastecimento`); só os campos que o painel usa. */
type AbastecimentoResponse = {
  id: string;
  placaVeiculo: string;
  nomePosto: string | null;
  nomeCombustivel: string;
  abastecidoEm: string;
  litros: number;
  valorTotal: number;
  /** Em km. */
  odometro: number | null;
  tanqueCheio: boolean;
};

/** Resposta de GET /abastecimentos (contrato `AbastecimentosPaginados`). */
type AbastecimentosPaginadosResponse = PaginaResponse<AbastecimentoResponse>;

/** Query de GET /abastecimentos: do mais recente para o mais antigo. */
type ListarAbastecimentosRequest = PaginacaoRequest & {
  motoristaId: string;
};

/**
 * EXPORTS
 */
export type { AbastecimentoResponse, AbastecimentosPaginadosResponse, ListarAbastecimentosRequest };
