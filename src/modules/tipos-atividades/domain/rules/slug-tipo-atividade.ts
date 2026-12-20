/**
 * IMPORTS
 */

/** Tamanho máximo do identificador no backend. */
const MAXIMO_DO_SLUG = 50;

/**
 * Identificador estável do tipo de atividade, gerado do nome: sem acento, minúsculo, palavras
 * ligadas por `_` e começando com letra, como o backend exige (ex.: "Em Descarga" → "em_descarga").
 */
const gerarSlugTipoAtividade = (nome: string): string =>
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
export { gerarSlugTipoAtividade };
