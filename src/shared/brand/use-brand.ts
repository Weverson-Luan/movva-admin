/**
 * IMPORTS
 */
import { type Brand, brand } from "./brand";

// O build é de um cliente só: a marca é fixa, sem contexto nem re-render.
const useBrand = (): Brand => brand;

/**
 * EXPORTS
 */
export { useBrand };
