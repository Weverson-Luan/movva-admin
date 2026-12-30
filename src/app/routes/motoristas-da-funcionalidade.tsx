/**
 * IMPORTS
 */
import MotoristasDaFeatureFlagView from "@/modules/feature-flags/presentation/view/motoristas-da-feature-flag-view";
import { useMotoristasDaFeatureFlagViewModel } from "@/modules/feature-flags/presentation/view-model/use-motoristas-da-feature-flag-view-model";

const MotoristasDaFuncionalidadeRoute = () => {
  return <MotoristasDaFeatureFlagView {...useMotoristasDaFeatureFlagViewModel()} />;
};

/**
 * EXPORTS
 */
export default MotoristasDaFuncionalidadeRoute;
