/**
 * IMPORTS
 */
import type { TipoFornecedor } from "@/shared/interfaces/http/fornecedores/fornecedor";

/** Uma opção de um campo de seleção. */
type OpcaoSelecao = {
  value: string;
  label: string;
};

/** Nome de cada ramo do fornecedor (contrato `TipoFornecedor`). */
const RAMO_LABEL: Record<TipoFornecedor, string> = {
  oficina: "Oficina",
  autopecas: "Autopeças",
  borracharia: "Borracharia",
  concessionaria: "Concessionária",
};

/** Ramos para o formulário (vazio = sem ramo). */
const RAMOS: OpcaoSelecao[] = (Object.keys(RAMO_LABEL) as TipoFornecedor[]).map((ramo) => ({
  value: ramo,
  label: RAMO_LABEL[ramo],
}));

/** Filtro de situação da lista. */
type FiltroSituacao = "todos" | "ativos" | "inativos";

const SITUACOES: OpcaoSelecao[] = [
  { value: "todos", label: "Todos" },
  { value: "ativos", label: "Ativos" },
  { value: "inativos", label: "Inativos" },
];

/** Situação escolhida → `ativo` da query (todos = sem filtro). */
const ATIVO_POR_SITUACAO: Record<FiltroSituacao, boolean | undefined> = {
  todos: undefined,
  ativos: true,
  inativos: false,
};

/**
 * EXPORTS
 */
export type { FiltroSituacao, OpcaoSelecao };
export { ATIVO_POR_SITUACAO, RAMO_LABEL, RAMOS, SITUACOES };
