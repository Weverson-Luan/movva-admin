/**
 * IMPORTS
 */
import type { TipoAtividadeItem } from "@/modules/tipos-atividades/presentation/view-model/use-tipos-atividades-view-model";

type TiposAtividadesListaProps = {
  itens: TipoAtividadeItem[];
  isLoading: boolean;
  /** Liga (`true`) ou desliga (`false`) o tipo na empresa. */
  onAlternarTipo: (tipoAtividadeId: string, ativo: boolean) => void;
};

/**
 * EXPORTS
 */
export type { TiposAtividadesListaProps };
