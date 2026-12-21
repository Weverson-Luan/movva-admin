/**
 * IMPORTS
 */
import NovaFormaPagamentoView from "@/modules/formas-pagamento/presentation/view/nova-forma-pagamento-view";
import { useNovaFormaPagamentoViewModel } from "@/modules/formas-pagamento/presentation/view-model/use-nova-forma-pagamento-view-model";

const NovaFormaPagamentoRoute = () => {
  return <NovaFormaPagamentoView {...useNovaFormaPagamentoViewModel()} />;
};

/**
 * EXPORTS
 */
export default NovaFormaPagamentoRoute;
