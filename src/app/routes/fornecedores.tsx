/**
 * IMPORTS
 */
import FornecedoresView from "@/modules/fornecedores/presentation/view/fornecedores-view";
import { useFornecedoresViewModel } from "@/modules/fornecedores/presentation/view-model/use-fornecedores-view-model";

const FornecedoresRoute = () => {
  return <FornecedoresView {...useFornecedoresViewModel()} />;
};

/**
 * EXPORTS
 */
export default FornecedoresRoute;
