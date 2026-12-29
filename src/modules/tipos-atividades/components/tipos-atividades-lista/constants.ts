/**
 * IMPORTS
 */
import type { CategoriaTipoAtividade } from "@/shared/interfaces/http/atividades/atividade";

const CATEGORIA_LABEL: Record<CategoriaTipoAtividade, string> = {
  trabalho: "Trabalho",
  descanso: "Descanso",
  outros: "Outros",
};

/**
 * EXPORTS
 */
export { CATEGORIA_LABEL };
