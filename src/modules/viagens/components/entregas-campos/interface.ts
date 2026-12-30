/**
 * IMPORTS
 */
import type { Control } from "react-hook-form";
import type { NovaViagemFormData } from "@/modules/viagens/presentation/schemas/nova-viagem.schema";

type EntregasCamposProps = {
  control: Control<NovaViagemFormData>;
  /** Ids das entregas, na ordem da viagem. */
  entregas: string[];
  disabled: boolean;
  onAdicionar: () => void;
  onRemover: (posicao: number) => void;
  onMover: (posicao: number, novaPosicao: number) => void;
};

/**
 * EXPORTS
 */
export type { EntregasCamposProps };
