/**
 * IMPORTS
 */

/** Tamanho máximo do identificador nos cadastros do backend (tipos de atividade, combustíveis). */
const MAXIMO_DO_SLUG = 50;

/**
 * Identificador estável de um cadastro, gerado do nome: sem acento, minúsculo, palavras ligadas
 * por `_` e começando com letra, como o backend exige (ex.: "Diesel S-10" → "diesel_s_10").
 */
const gerarSlug = (nome: string): string =>
  nome
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^[^a-z]+/, "")
    .replace(/_+$/, "")
    .slice(0, MAXIMO_DO_SLUG)
    .replace(/_+$/, "");

/**
 * EXPORTS
 */
export { gerarSlug };
