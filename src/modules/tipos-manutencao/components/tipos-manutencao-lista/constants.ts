/**
 * IMPORTS
 */
import type { CategoriaTipoManutencao } from "@/shared/interfaces/http/tipos-manutencao/tipo-manutencao-da-empresa";

const CATEGORIA_LABEL: Record<CategoriaTipoManutencao, string> = {
  preventiva: "Preventiva",
  corretiva: "Corretiva",
  preditiva: "Preditiva",
};

/** Linhas de esqueleto enquanto a lista carrega. */
const LINHAS_CARREGANDO = 5;

/**
 * EXPORTS
 */
export { CATEGORIA_LABEL, LINHAS_CARREGANDO };
