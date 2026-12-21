/**
 * IMPORTS
 */

/** Combustível como a API devolve (contrato `Combustivel`); só os campos que o painel usa. */
type CombustivelResponse = {
  id: string;
  slug: string;
  nome: string;
  descricao: string | null;
  /** Unidade de medida do abastecimento, ex.: "L". */
  unidade: string;
  ativo: boolean;
};

/** Corpo de POST /combustiveis (contrato `CriarCombustivelEntrada`). */
type CriarCombustivelRequest = {
  slug: string;
  nome: string;
  descricao: string | null;
  unidade: string;
};

/** Corpo de PATCH /combustiveis/:id (contrato `EditarCombustivelEntrada`). */
type EditarCombustivelRequest = {
  nome?: string;
  descricao?: string | null;
  unidade?: string;
  ativo?: boolean;
};

/**
 * EXPORTS
 */
export type { CombustivelResponse, CriarCombustivelRequest, EditarCombustivelRequest };
