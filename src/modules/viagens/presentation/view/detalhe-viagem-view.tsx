/**
 * IMPORTS
 */
import { ArrowLeft } from "lucide-react";
import type { FC } from "react";
import { AndamentoBadge } from "@/modules/viagens/components/andamento-badge";
import { DocumentoForm } from "@/modules/viagens/components/documento-form";
import { DocumentosLista } from "@/modules/viagens/components/documentos-lista";
import { EntregasLista } from "@/modules/viagens/components/entregas-lista";
import type { DetalheViagemViewModel } from "@/modules/viagens/presentation/view-model/use-detalhe-viagem-view-model";
import { Button } from "@/shared/components/ui/button";
import { CampoDetalhe } from "@/shared/components/ui/campo-detalhe";
import { Card, CardHeader } from "@/shared/components/ui/card";
import { ConfirmDialog } from "@/shared/components/ui/confirm-dialog";
import { PageHeader } from "@/shared/components/ui/page-header";
import { Skeleton } from "@/shared/components/ui/skeleton";

const DetalheViagemView: FC<DetalheViagemViewModel> = ({
  titulo,
  subtitulo,
  isLoading,
  isNaoEncontrada,
  andamento,
  campos,
  isEntregasLigadas,
  entregas,
  isDocumentosLigados,
  documentos,
  documentoForm,
  isAnexando,
  podeAlterar,
  exclusao,
  onExcluirDocumento,
  cancelamento,
  onCancelarViagem,
  onVoltar,
}) => {
  return (
    <section>
      <PageHeader title={titulo} subtitle={subtitulo} />

      <div className="flex flex-col gap-6 p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Button appearance="ghost" onClick={onVoltar}>
            <ArrowLeft size={18} aria-hidden />
            Voltar para viagens
          </Button>
          {podeAlterar ? (
            <Button appearance="danger" onClick={onCancelarViagem}>
              Cancelar viagem
            </Button>
          ) : null}
        </div>

        {isLoading ? <Skeleton className="h-64 w-full rounded-brand-lg" /> : null}

        {isNaoEncontrada ? (
          <Card>
            <p className="text-sm text-muted">Não foi possível carregar esta viagem.</p>
          </Card>
        ) : null}

        {andamento ? (
          <>
            <Card>
              <CardHeader title="Viagem" aside={<AndamentoBadge andamento={andamento} />} />
              <dl className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {campos.map((campo) => (
                  <CampoDetalhe key={campo.rotulo} {...campo} />
                ))}
              </dl>
            </Card>

            {isEntregasLigadas ? (
              <Card>
                <CardHeader title="Entregas" description="Na ordem da viagem." />
                <EntregasLista entregas={entregas} />
              </Card>
            ) : null}

            {isDocumentosLigados ? (
              <Card>
                <CardHeader title="Documentos" description="O motorista abre no app, mesmo sem internet." />
                <div className="flex flex-col gap-6">
                  <DocumentosLista documentos={documentos} onRemover={podeAlterar ? onExcluirDocumento : undefined} />
                  {podeAlterar ? (
                    <DocumentoForm {...documentoForm} textoEnviar="Anexar documento" isEnviando={isAnexando} />
                  ) : null}
                </div>
              </Card>
            ) : null}
          </>
        ) : null}
      </div>

      <ConfirmDialog
        aberto={exclusao.aberto}
        titulo="Excluir documento?"
        descricao="Ele sai do app do motorista na próxima atualização."
        textoConfirmar="Excluir"
        tom="danger"
        isConfirmando={exclusao.isConfirmando}
        onConfirmar={exclusao.onConfirmar}
        onCancelar={exclusao.onFechar}
      />
      <ConfirmDialog
        aberto={cancelamento.aberto}
        titulo="Cancelar viagem?"
        descricao="A viagem sai do app do motorista e não volta. O número do manifesto não poderá ser usado de novo."
        textoConfirmar="Cancelar viagem"
        textoCancelar="Voltar"
        tom="danger"
        isConfirmando={cancelamento.isConfirmando}
        onConfirmar={cancelamento.onConfirmar}
        onCancelar={cancelamento.onFechar}
      />
    </section>
  );
};

/**
 * EXPORTS
 */
export default DetalheViagemView;
