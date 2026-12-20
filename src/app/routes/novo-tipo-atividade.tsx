/**
 * IMPORTS
 */
import NovoTipoAtividadeView from "@/modules/tipos-atividades/presentation/view/novo-tipo-atividade-view";
import { useNovoTipoAtividadeViewModel } from "@/modules/tipos-atividades/presentation/view-model/use-novo-tipo-atividade-view-model";

const NovoTipoAtividadeRoute = () => {
  return <NovoTipoAtividadeView {...useNovoTipoAtividadeViewModel()} />;
};

/**
 * EXPORTS
 */
export default NovoTipoAtividadeRoute;
