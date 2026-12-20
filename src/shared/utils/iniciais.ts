/**
 * IMPORTS
 */

/** Iniciais para o avatar sem foto: "Maria Souza" → "MS". */
const obterIniciais = (nome: string) =>
  nome
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0]?.toUpperCase())
    .join("");

/**
 * EXPORTS
 */
export { obterIniciais };
