/**
 * IMPORTS
 */
import { SituacaoBadge } from "@/modules/notificacoes/components/situacao-badge";
import { Tabela } from "@/shared/components/ui/tabela";
import type { NotificacoesListaProps } from "./interface";

// Uma linha por motorista que recebeu.
const NotificacoesLista = ({ itens, isLoading, onAbrir }: NotificacoesListaProps) => {
  return (
    <Tabela
      itens={itens}
      idDoItem={(notificacao) => notificacao.id}
      isLoading={isLoading}
      textoVazio="Nenhuma notificação enviada."
      onAbrir={onAbrir}
      colunas={[
        { titulo: "Título", renderizar: (notificacao) => notificacao.titulo },
        { titulo: "Motorista", renderizar: (notificacao) => notificacao.motorista },
        { titulo: "Assunto", tom: "apoio", renderizar: (notificacao) => notificacao.assunto },
        { titulo: "Anexos", tom: "apoio", renderizar: (notificacao) => notificacao.anexos },
        { titulo: "Enviada em", tom: "apoio", renderizar: (notificacao) => notificacao.enviadaEm },
        { titulo: "Situação", renderizar: (notificacao) => <SituacaoBadge situacao={notificacao.situacao} /> },
        { titulo: "Confirmada em", tom: "apoio", renderizar: (notificacao) => notificacao.confirmadaEm },
      ]}
    />
  );
};

/**
 * EXPORTS
 */
export { NotificacoesLista };
