/**
 * IMPORTS
 */
import type { TipoManutencaoItem } from "@/modules/tipos-manutencao/presentation/view-model/use-tipos-manutencao-view-model";

type TiposManutencaoListaProps = {
  itens: TipoManutencaoItem[];
  isLoading: boolean;
  /** Liga (`true`) ou desliga (`false`) o tipo na empresa. */
  onAlternarTipo: (tipoManutencaoId: string, ativo: boolean) => void;
};

/**
 * EXPORTS
 */
export type { TiposManutencaoListaProps };
