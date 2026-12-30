/**
 * IMPORTS
 */
import ViagensView from "@/modules/viagens/presentation/view/viagens-view";
import { useViagensViewModel } from "@/modules/viagens/presentation/view-model/use-viagens-view-model";

const ViagensRoute = () => {
  return <ViagensView {...useViagensViewModel()} />;
};

/**
 * EXPORTS
 */
export default ViagensRoute;
