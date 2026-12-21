/**
 * IMPORTS
 */
import PostoFormView from "@/modules/postos/presentation/view/posto-form-view";
import { usePostoFormViewModel } from "@/modules/postos/presentation/view-model/use-posto-form-view-model";

const EditarPostoRoute = () => {
  return <PostoFormView {...usePostoFormViewModel()} />;
};

/**
 * EXPORTS
 */
export default EditarPostoRoute;
