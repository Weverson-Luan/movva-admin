/**
 * IMPORTS
 */
import type { CategoriaTipoAtividade } from "@/shared/interfaces/http/atividades/atividade";

/** Só atividade de trabalho entra no cálculo de direção contínua; descanso e outros, nunca. */
const podeContarComoDirecao = (categoria: CategoriaTipoAtividade): boolean => categoria === "trabalho";

/**
 * EXPORTS
 */
export { podeContarComoDirecao };
