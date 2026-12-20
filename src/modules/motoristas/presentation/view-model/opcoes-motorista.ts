/**
 * IMPORTS
 */
import type { CategoriaCnh, SituacaoMotorista } from "@/shared/interfaces/http/motoristas/motorista";

/** Uma opção de um campo de seleção do formulário. */
type OpcaoSelecao = {
  value: string;
  label: string;
};

/** Categorias de CNH aceitas para motorista (cadastro e edição). */
const CATEGORIAS_CNH: (OpcaoSelecao & { value: CategoriaCnh })[] = [
  { value: "C", label: "C" },
  { value: "D", label: "D" },
  { value: "E", label: "E" },
];

/** Situações do motorista na empresa (edição). */
const SITUACOES_MOTORISTA: (OpcaoSelecao & { value: SituacaoMotorista })[] = [
  { value: "ativo", label: "Ativo" },
  { value: "afastado", label: "Afastado" },
  { value: "ferias", label: "Férias" },
  { value: "desligado", label: "Desligado" },
];

/**
 * EXPORTS
 */
export type { OpcaoSelecao };
export { CATEGORIAS_CNH, SITUACOES_MOTORISTA };
