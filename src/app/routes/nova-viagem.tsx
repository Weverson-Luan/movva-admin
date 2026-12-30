/**
 * IMPORTS
 */
import NovaViagemView from "@/modules/viagens/presentation/view/nova-viagem-view";
import { useNovaViagemViewModel } from "@/modules/viagens/presentation/view-model/use-nova-viagem-view-model";

const NovaViagemRoute = () => {
  return <NovaViagemView {...useNovaViagemViewModel()} />;
};

/**
 * EXPORTS
 */
export default NovaViagemRoute;
