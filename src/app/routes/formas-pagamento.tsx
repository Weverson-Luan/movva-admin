/**
 * IMPORTS
 */
import FormasPagamentoView from "@/modules/formas-pagamento/presentation/view/formas-pagamento-view";
import { useFormasPagamentoViewModel } from "@/modules/formas-pagamento/presentation/view-model/use-formas-pagamento-view-model";

const FormasPagamentoRoute = () => {
  return <FormasPagamentoView {...useFormasPagamentoViewModel()} />;
};

/**
 * EXPORTS
 */
export default FormasPagamentoRoute;
