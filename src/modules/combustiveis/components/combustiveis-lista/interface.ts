/**
 * IMPORTS
 */
import type { CombustivelItem } from "@/modules/combustiveis/presentation/view-model/use-combustiveis-view-model";

type CombustiveisListaProps = {
  itens: CombustivelItem[];
  isLoading: boolean;
  /** Ativa (`true`) ou desativa (`false`) o combustível. */
  onAlternarCombustivel: (combustivelId: string, ativo: boolean) => void;
};

/**
 * EXPORTS
 */
export type { CombustiveisListaProps };
