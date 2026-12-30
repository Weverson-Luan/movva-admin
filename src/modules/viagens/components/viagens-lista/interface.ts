/**
 * IMPORTS
 */
import type { ViagemItem } from "@/modules/viagens/presentation/view-model/use-viagens-view-model";

type ViagensListaProps = {
  itens: ViagemItem[];
  isLoading: boolean;
  textoVazio: string;
  onAbrirViagem: (viagemId: string) => void;
};

/**
 * EXPORTS
 */
export type { ViagensListaProps };
