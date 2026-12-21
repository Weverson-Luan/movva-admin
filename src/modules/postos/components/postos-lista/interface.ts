/**
 * IMPORTS
 */
import type { PostoItem } from "@/modules/postos/presentation/view-model/use-postos-view-model";

type PostosListaProps = {
  itens: PostoItem[];
  isLoading: boolean;
  /** Abre o posto para editar. */
  onAbrirPosto: (postoId: string) => void;
  /** Ativa (`true`) ou desativa (`false`) o posto. */
  onAlternarPosto: (postoId: string, ativo: boolean) => void;
};

/**
 * EXPORTS
 */
export type { PostosListaProps };
