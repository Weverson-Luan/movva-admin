/**
 * IMPORTS
 */
import NotificacoesView from "@/modules/notificacoes/presentation/view/notificacoes-view";
import { useNotificacoesViewModel } from "@/modules/notificacoes/presentation/view-model/use-notificacoes-view-model";

const NotificacoesRoute = () => {
  return <NotificacoesView {...useNotificacoesViewModel()} />;
};

/**
 * EXPORTS
 */
export default NotificacoesRoute;
