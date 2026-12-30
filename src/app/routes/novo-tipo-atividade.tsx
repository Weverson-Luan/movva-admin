/**
 * IMPORTS
 */
import TipoAtividadeFormView from "@/modules/tipos-atividades/presentation/view/tipo-atividade-form-view";
import { useTipoAtividadeFormViewModel } from "@/modules/tipos-atividades/presentation/view-model/use-tipo-atividade-form-view-model";

const NovoTipoAtividadeRoute = () => {
  return <TipoAtividadeFormView {...useTipoAtividadeFormViewModel()} />;
};

/**
 * EXPORTS
 */
export default NovoTipoAtividadeRoute;
