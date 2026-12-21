/**
 * IMPORTS
 */
import type { FormaPagamentoItem } from "@/modules/formas-pagamento/presentation/view-model/use-formas-pagamento-view-model";
import type { FormaPagamento } from "@/shared/interfaces/http/formas-pagamento/forma-pagamento-da-empresa";

type FormasPagamentoListaProps = {
  itens: FormaPagamentoItem[];
  isLoading: boolean;
  /** Libera (`true`) ou bloqueia (`false`) a forma na empresa. */
  onAlternarForma: (forma: FormaPagamento, ativo: boolean) => void;
};

/**
 * EXPORTS
 */
export type { FormasPagamentoListaProps };
