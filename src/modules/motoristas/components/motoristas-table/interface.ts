/**
 * IMPORTS
 */
import type { MotoristaItem } from "@/modules/motoristas/presentation/view-model/use-motoristas-view-model";

type MotoristasTableProps = {
  itens: MotoristaItem[];
  isLoading: boolean;
  /** Abre o detalhe do motorista (clique na linha ou no nome). */
  onAbrirMotorista: (motoristaId: string) => void;
};

/**
 * EXPORTS
 */
export type { MotoristasTableProps };
