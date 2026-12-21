/**
 * IMPORTS
 */
import NovoTipoManutencaoView from "@/modules/tipos-manutencao/presentation/view/novo-tipo-manutencao-view";
import { useNovoTipoManutencaoViewModel } from "@/modules/tipos-manutencao/presentation/view-model/use-novo-tipo-manutencao-view-model";

const NovoTipoManutencaoRoute = () => {
  return <NovoTipoManutencaoView {...useNovoTipoManutencaoViewModel()} />;
};

/**
 * EXPORTS
 */
export default NovoTipoManutencaoRoute;
