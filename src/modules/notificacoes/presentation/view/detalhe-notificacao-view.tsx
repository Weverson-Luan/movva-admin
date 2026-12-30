/**
 * IMPORTS
 */
import { ArrowLeft } from "lucide-react";
import type { FC } from "react";
import { AnexosDaNotificacao } from "@/modules/notificacoes/components/anexos-da-notificacao";
import { FotoDaCiencia } from "@/modules/notificacoes/components/foto-da-ciencia";
import { ReenvioDaNotificacao } from "@/modules/notificacoes/components/reenvio-da-notificacao";
import { SituacaoBadge } from "@/modules/notificacoes/components/situacao-badge";
import type { DetalheNotificacaoViewModel } from "@/modules/notificacoes/presentation/view-model/use-detalhe-notificacao-view-model";
import { Button } from "@/shared/components/ui/button";
import { CampoDetalhe } from "@/shared/components/ui/campo-detalhe";
import { Card, CardHeader } from "@/shared/components/ui/card";
import { PageHeader } from "@/shared/components/ui/page-header";
import { Skeleton } from "@/shared/components/ui/skeleton";

const DetalheNotificacaoView: FC<DetalheNotificacaoViewModel> = ({
  titulo,
  subtitulo,
  isLoading,
  isNaoEncontrada,
  notificacao,
  reenvio,
  onVoltar,
}) => {
  return (
    <section>
      <PageHeader title={titulo} subtitle={subtitulo} />

      <div className="flex flex-col gap-6 p-8">
        <Button appearance="ghost" onClick={onVoltar} className="self-start">
          <ArrowLeft size={18} aria-hidden />
          Voltar para notificações
        </Button>

        {isLoading ? <Skeleton className="h-64 w-full rounded-brand-lg" /> : null}

        {isNaoEncontrada ? (
          <Card>
            <p className="text-sm text-muted">Não foi possível carregar esta notificação.</p>
          </Card>
        ) : null}

        {notificacao ? (
          <>
            <Card>
              <CardHeader title={notificacao.titulo} aside={<SituacaoBadge situacao={notificacao.situacao} />} />
              <p className="mb-6 whitespace-pre-line text-sm text-text wrap-anywhere">{notificacao.mensagem}</p>
              <dl className="grid grid-cols-1 gap-5 border-t border-border pt-6 sm:grid-cols-2 xl:grid-cols-5">
                {notificacao.campos.map((campo) => (
                  <CampoDetalhe key={campo.rotulo} {...campo} />
                ))}
              </dl>
            </Card>

            {notificacao.fotoDaCiencia ? (
              <Card>
                <CardHeader title="Reconhecimento facial" description={notificacao.fotoDaCiencia.legenda} />
                <FotoDaCiencia foto={notificacao.fotoDaCiencia} />
              </Card>
            ) : null}

            <Card>
              <CardHeader title="Anexos" description="Na ordem em que o motorista vê no app." />
              <AnexosDaNotificacao anexos={notificacao.anexos} />
            </Card>

            <ReenvioDaNotificacao {...reenvio} />
          </>
        ) : null}
      </div>
    </section>
  );
};

/**
 * EXPORTS
 */
export default DetalheNotificacaoView;
