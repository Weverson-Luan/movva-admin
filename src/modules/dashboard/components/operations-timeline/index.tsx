/**
 * IMPORTS
 */
// components
import { Button } from "@/shared/components/ui/button";
import { Card, CardHeader } from "@/shared/components/ui/card";
import { Select } from "@/shared/components/ui/select";
import { Skeleton } from "@/shared/components/ui/skeleton";
// constants
import { OPCOES_DO_FILTRO, POSTS_CARREGANDO, VAZIO_POR_FILTRO } from "./constants";
// typings
import type { OperationsTimelineProps } from "./interface";
// variants css
import { operationsTimelineVariants } from "./operations-timeline.variants";
import { TimelinePostCard } from "./timeline-post-card";

const OperationsTimeline = ({
  eventos,
  filtro,
  onFiltrar,
  isLoading,
  temMaisEventos,
  isCarregandoMais,
  descricaoAtualizacao,
  onCarregarMais,
}: OperationsTimelineProps) => {
  const styles = operationsTimelineVariants();

  const aside = (
    <div className={styles.aside()}>
      <span className={styles.live()}>
        <span className={styles.liveDot()} aria-hidden />
        {descricaoAtualizacao}
      </span>
      <Select
        label="Filtrar a linha do tempo"
        hideLabel
        size="sm"
        className={styles.filter()}
        options={OPCOES_DO_FILTRO}
        value={filtro}
        onChange={(event) => onFiltrar(event.target.value as typeof filtro)}
      />
    </div>
  );

  const renderConteudo = () => {
    if (isLoading) {
      return (
        <div className={styles.feed()}>
          {Array.from({ length: POSTS_CARREGANDO }, (_, indice) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: placeholders fixos, sem identidade
            <div key={indice} className={styles.skeletonPost()}>
              <div className={styles.skeletonHeader()}>
                <Skeleton className={styles.skeletonAvatar()} />
                <Skeleton className={styles.skeletonAuthor()} />
              </div>
              <Skeleton className={styles.skeletonCaption()} />
            </div>
          ))}
        </div>
      );
    }

    if (eventos.length === 0) {
      return <p className={styles.empty()}>{VAZIO_POR_FILTRO[filtro]}</p>;
    }

    return (
      <div className={styles.feed()}>
        {eventos.map((evento) => (
          <TimelinePostCard key={evento.id} evento={evento} />
        ))}
      </div>
    );
  };

  return (
    <Card>
      <CardHeader title="Linha do tempo" description="O que os motoristas estão fazendo agora" aside={aside} />

      {renderConteudo()}

      {temMaisEventos ? (
        <div className={styles.footer()}>
          <Button appearance="ghost" isLoading={isCarregandoMais} onClick={onCarregarMais}>
            Carregar mais
          </Button>
        </div>
      ) : null}
    </Card>
  );
};

/**
 * EXPORTS
 */
export { OperationsTimeline };
