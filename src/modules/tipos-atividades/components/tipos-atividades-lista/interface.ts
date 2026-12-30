/**
 * IMPORTS
 */
import type { TipoAtividadeItem } from "@/modules/tipos-atividades/presentation/view-model/use-tipos-atividades-view-model";

type TiposAtividadesListaProps = {
  itens: TipoAtividadeItem[];
  isLoading: boolean;
  /** Abre a edição do tipo. */
  onAbrirTipo: (tipoAtividadeId: string) => void;
  /** Liga (`true`) ou desliga (`false`) o tipo na empresa. */
  onAlternarTipo: (tipoAtividadeId: string, ativo: boolean) => void;
};

/**
 * EXPORTS
 */
export type { TiposAtividadesListaProps };
