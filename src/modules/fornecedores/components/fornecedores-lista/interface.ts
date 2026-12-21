/**
 * IMPORTS
 */
import type { FornecedorItem } from "@/modules/fornecedores/presentation/view-model/use-fornecedores-view-model";

type FornecedoresListaProps = {
  itens: FornecedorItem[];
  isLoading: boolean;
  /** Texto quando não há fornecedor (muda com a busca). */
  textoVazio: string;
  /** Abre o fornecedor para editar. */
  onAbrirFornecedor: (fornecedorId: string) => void;
  /** Ativa (`true`) ou desativa (`false`) o fornecedor. */
  onAlternarFornecedor: (fornecedorId: string, ativo: boolean) => void;
};

/**
 * EXPORTS
 */
export type { FornecedoresListaProps };
