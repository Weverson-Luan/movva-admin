/**
 * IMPORTS
 */
import type { CategoriaTipoAtividade } from "@/shared/interfaces/http/atividades/atividade";

const CATEGORIA_LABEL: Record<CategoriaTipoAtividade, string> = {
  trabalho: "Trabalho",
  descanso: "Descanso",
  outros: "Outros",
};

/** Linhas de esqueleto enquanto a lista carrega. */
const LINHAS_CARREGANDO = 5;

/**
 * EXPORTS
 */
export { CATEGORIA_LABEL, LINHAS_CARREGANDO };
