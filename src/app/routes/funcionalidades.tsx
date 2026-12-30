/**
 * IMPORTS
 */
import FeatureFlagsView from "@/modules/feature-flags/presentation/view/feature-flags-view";
import { useFeatureFlagsViewModel } from "@/modules/feature-flags/presentation/view-model/use-feature-flags-view-model";

const FuncionalidadesRoute = () => {
  return <FeatureFlagsView {...useFeatureFlagsViewModel()} />;
};

/**
 * EXPORTS
 */
export default FuncionalidadesRoute;
