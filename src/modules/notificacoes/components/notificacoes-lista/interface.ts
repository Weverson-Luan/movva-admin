/**
 * IMPORTS
 */
import type { NotificacaoItem } from "@/modules/notificacoes/presentation/view-model/use-notificacoes-view-model";

type NotificacoesListaProps = {
  itens: NotificacaoItem[];
  isLoading: boolean;
  onAbrir: (notificacaoId: string) => void;
};

/**
 * EXPORTS
 */
export type { NotificacoesListaProps };
