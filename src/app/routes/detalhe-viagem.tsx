/**
 * IMPORTS
 */
import DetalheViagemView from "@/modules/viagens/presentation/view/detalhe-viagem-view";
import { useDetalheViagemViewModel } from "@/modules/viagens/presentation/view-model/use-detalhe-viagem-view-model";

const DetalheViagemRoute = () => {
  return <DetalheViagemView {...useDetalheViagemViewModel()} />;
};

/**
 * EXPORTS
 */
export default DetalheViagemRoute;
