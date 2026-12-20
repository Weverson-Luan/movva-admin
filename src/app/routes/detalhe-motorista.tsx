/**
 * IMPORTS
 */
import DetalheMotoristaView from "@/modules/motoristas/presentation/view/detalhe-motorista-view";
import { useDetalheMotoristaViewModel } from "@/modules/motoristas/presentation/view-model/use-detalhe-motorista-view-model";

const DetalheMotoristaRoute = () => {
  return <DetalheMotoristaView {...useDetalheMotoristaViewModel()} />;
};

/**
 * EXPORTS
 */
export default DetalheMotoristaRoute;
