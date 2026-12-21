/**
 * IMPORTS
 */
import CombustiveisView from "@/modules/combustiveis/presentation/view/combustiveis-view";
import { useCombustiveisViewModel } from "@/modules/combustiveis/presentation/view-model/use-combustiveis-view-model";

const CombustiveisRoute = () => {
  return <CombustiveisView {...useCombustiveisViewModel()} />;
};

/**
 * EXPORTS
 */
export default CombustiveisRoute;
