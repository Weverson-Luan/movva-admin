/**
 * IMPORTS
 */
import TiposAtividadesView from "@/modules/tipos-atividades/presentation/view/tipos-atividades-view";
import { useTiposAtividadesViewModel } from "@/modules/tipos-atividades/presentation/view-model/use-tipos-atividades-view-model";

const TiposAtividadesRoute = () => {
  return <TiposAtividadesView {...useTiposAtividadesViewModel()} />;
};

/**
 * EXPORTS
 */
export default TiposAtividadesRoute;
