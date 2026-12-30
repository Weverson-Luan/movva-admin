/**
 * IMPORTS
 */
import NovaFeatureFlagView from "@/modules/feature-flags/presentation/view/nova-feature-flag-view";
import { useNovaFeatureFlagViewModel } from "@/modules/feature-flags/presentation/view-model/use-nova-feature-flag-view-model";

const NovaFuncionalidadeRoute = () => {
  return <NovaFeatureFlagView {...useNovaFeatureFlagViewModel()} />;
};

/**
 * EXPORTS
 */
export default NovaFuncionalidadeRoute;
