/**
 * IMPORTS
 */
import type { PaginacaoRequest } from "@/shared/interfaces/http/api-response";

/** Veículo como a API devolve (contrato `Veiculo`); só os campos que o painel usa. */
type VeiculoResponse = {
  id: string;
  empresaId: string;
  /** Somente letras e números, sem máscara (ex.: ABC1D23). */
  placa: string;
  marca: string | null;
  modelo: string | null;
  /** Em km. */
  odometroAtual: number | null;
  ativo: boolean;
};

/** Query de GET /veiculos/empresa. `empresaId` só para o admin; o gestor usa a própria. */
type ListarVeiculosRequest = PaginacaoRequest & {
  empresaId?: string;
  ativo?: boolean;
};

/**
 * EXPORTS
 */
export type { ListarVeiculosRequest, VeiculoResponse };
