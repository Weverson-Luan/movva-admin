/**
 * IMPORTS
 */
import type { CategoriaTipoManutencao } from "@/shared/interfaces/http/tipos-manutencao/tipo-manutencao-da-empresa";

const CATEGORIA_LABEL: Record<CategoriaTipoManutencao, string> = {
  preventiva: "Preventiva",
  corretiva: "Corretiva",
  preditiva: "Preditiva",
};

/**
 * EXPORTS
 */
export { CATEGORIA_LABEL };
