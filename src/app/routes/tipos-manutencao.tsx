/**
 * IMPORTS
 */
import TiposManutencaoView from "@/modules/tipos-manutencao/presentation/view/tipos-manutencao-view";
import { useTiposManutencaoViewModel } from "@/modules/tipos-manutencao/presentation/view-model/use-tipos-manutencao-view-model";

const TiposManutencaoRoute = () => {
  return <TiposManutencaoView {...useTiposManutencaoViewModel()} />;
};

/**
 * EXPORTS
 */
export default TiposManutencaoRoute;
