/**
 * IMPORTS
 */
import DetalheNotificacaoView from "@/modules/notificacoes/presentation/view/detalhe-notificacao-view";
import { useDetalheNotificacaoViewModel } from "@/modules/notificacoes/presentation/view-model/use-detalhe-notificacao-view-model";

const DetalheNotificacaoRoute = () => {
  return <DetalheNotificacaoView {...useDetalheNotificacaoViewModel()} />;
};

/**
 * EXPORTS
 */
export default DetalheNotificacaoRoute;
