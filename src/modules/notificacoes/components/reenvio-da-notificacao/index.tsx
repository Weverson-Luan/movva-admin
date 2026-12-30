/**
 * IMPORTS
 */
import { Search } from "lucide-react";
import { SeletorDeDestinatarios } from "@/modules/notificacoes/components/seletor-de-destinatarios";
import { Button } from "@/shared/components/ui/button";
import { Card, CardHeader } from "@/shared/components/ui/card";
import { ConfirmDialog } from "@/shared/components/ui/confirm-dialog";
import { Input } from "@/shared/components/ui/input";
import { Pagination } from "@/shared/components/ui/pagination";
import type { ReenvioDaNotificacaoProps } from "./interface";

// Quem ficou sem a notificação: escolher e mandar a mesma, sem duplicar para quem já tem.
const ReenvioDaNotificacao = ({
  descricao,
  isLoading,
  temMotoristas,
  busca,
  onBuscar,
  motoristas,
  paginacao,
  onAlternarMotorista,
  isTodosEscolhidos,
  onAlternarTodos,
  textoReenviar,
  isPodeReenviar,
  onReenviar,
  confirmacao,
  isReenviando,
}: ReenvioDaNotificacaoProps) => {
  return (
    <Card>
      <CardHeader title="Quem não recebeu" description={descricao} />
      {temMotoristas ? (
        <div className="flex flex-col gap-5">
          <Input
            label="Buscar motorista"
            type="search"
            placeholder="Nome ou matrícula"
            icon={<Search size={18} aria-hidden />}
            value={busca}
            onChange={(event) => onBuscar(event.target.value)}
          />
          <SeletorDeDestinatarios
            motoristas={motoristas}
            isLoading={isLoading}
            textoVazio="Nenhum motorista encontrado."
            onAlternarMotorista={onAlternarMotorista}
          />
          {paginacao.total > 0 ? <Pagination {...paginacao} /> : null}
          <div className="flex justify-end gap-3">
            <Button appearance="ghost" onClick={onAlternarTodos} disabled={isReenviando}>
              {isTodosEscolhidos ? "Desmarcar todos" : "Marcar todos"}
            </Button>
            <Button onClick={onReenviar} disabled={!isPodeReenviar} isLoading={isReenviando}>
              {textoReenviar}
            </Button>
          </div>
        </div>
      ) : null}

      <ConfirmDialog
        aberto={confirmacao.aberta}
        titulo="Reenviar a notificação?"
        descricao={confirmacao.descricao}
        textoConfirmar="Reenviar"
        isConfirmando={isReenviando}
        onConfirmar={confirmacao.onConfirmar}
        onCancelar={confirmacao.onCancelar}
      />
    </Card>
  );
};

/**
 * EXPORTS
 */
export { ReenvioDaNotificacao };
