/**
 * IMPORTS
 */
import EditarFeatureFlagView from "@/modules/feature-flags/presentation/view/editar-feature-flag-view";
import { useEditarFeatureFlagViewModel } from "@/modules/feature-flags/presentation/view-model/use-editar-feature-flag-view-model";

const EditarFuncionalidadeRoute = () => {
  return <EditarFeatureFlagView {...useEditarFeatureFlagViewModel()} />;
};

/**
 * EXPORTS
 */
export default EditarFuncionalidadeRoute;
