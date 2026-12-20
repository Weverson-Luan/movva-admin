/**
 * IMPORTS
 */
import type { SituacaoMotorista } from "@/shared/interfaces/http/motoristas/motorista";

const SITUACAO_LABEL: Record<SituacaoMotorista, string> = {
  ativo: "Ativo",
  afastado: "Afastado",
  ferias: "Férias",
  desligado: "Desligado",
};

/**
 * EXPORTS
 */
export { SITUACAO_LABEL };
