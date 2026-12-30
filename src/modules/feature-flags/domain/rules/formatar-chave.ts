/**
 * IMPORTS
 */

/** "Checklist do Veículo" → "checklist_do_veiculo": o formato que o backend aceita, a cada digitação. */
const formatarChave = (texto: string) =>
  texto
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^[^a-z]+/, "");

/**
 * EXPORTS
 */
export { formatarChave };
