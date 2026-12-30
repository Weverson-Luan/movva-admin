/**
 * IMPORTS
 */
import NovaNotificacaoView from "@/modules/notificacoes/presentation/view/nova-notificacao-view";
import { useNovaNotificacaoViewModel } from "@/modules/notificacoes/presentation/view-model/use-nova-notificacao-view-model";

const NovaNotificacaoRoute = () => {
  return <NovaNotificacaoView {...useNovaNotificacaoViewModel()} />;
};

/**
 * EXPORTS
 */
export default NovaNotificacaoRoute;
