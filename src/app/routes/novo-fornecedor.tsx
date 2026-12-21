/**
 * IMPORTS
 */
import FornecedorFormView from "@/modules/fornecedores/presentation/view/fornecedor-form-view";
import { useFornecedorFormViewModel } from "@/modules/fornecedores/presentation/view-model/use-fornecedor-form-view-model";

const NovoFornecedorRoute = () => {
  return <FornecedorFormView {...useFornecedorFormViewModel()} />;
};

/**
 * EXPORTS
 */
export default NovoFornecedorRoute;
