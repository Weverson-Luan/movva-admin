/**
 * IMPORTS
 */
// constants
import { ICONE_POR_ACAO, ROTULO_POR_ACAO, TOM_POR_ACAO } from "./constants";
// typings
import type { TimelinePostCardProps } from "./interface";
// variants css
import { timelinePostCardVariants } from "./operations-timeline.variants";

const TimelinePostCard = ({ evento }: TimelinePostCardProps) => {
  const { acao, autor, autorFoto, autorIniciais, descricao, detalhe, periodo, horario, horarioCompleto } = evento;
  const styles = timelinePostCardVariants({ tom: TOM_POR_ACAO[acao] });
  const Icone = ICONE_POR_ACAO[acao];
  const rotulo = ROTULO_POR_ACAO[acao];

  return (
    <article className={styles.root()}>
      <header className={styles.header()}>
        <span className={styles.avatar()} aria-hidden>
          {autorFoto ? <img src={autorFoto} alt="" className={styles.avatarImage()} /> : autorIniciais}
        </span>
        <div className={styles.identity()}>
          <span className={styles.author()}>{autor}</span>
          <time className={styles.time()} title={horarioCompleto}>
            {horario}
          </time>
        </div>
        <span className={styles.badge()}>
          <Icone size={12} aria-hidden />
          {rotulo}
        </span>
      </header>

      <div className={styles.caption()}>
        <p className={styles.description()}>
          <span className={styles.descriptionAuthor()}>{autor}</span> {descricao}
        </p>
        {detalhe ? (
          <p className={styles.detail()} title={detalhe}>
            {detalhe}
          </p>
        ) : null}
      </div>

      {periodo ? (
        <dl className={styles.period()}>
          <div className={styles.periodItem()}>
            <dt className={styles.periodLabel()}>Início</dt>
            <dd className={styles.periodValue()}>{periodo.inicio}</dd>
          </div>
          <div className={styles.periodItem()}>
            <dt className={styles.periodLabel()}>Fim</dt>
            <dd className={periodo.emAndamento ? styles.periodValueOngoing() : styles.periodValue()}>{periodo.fim}</dd>
          </div>
          <div className={styles.periodItem()}>
            <dt className={styles.periodLabel()}>Duração</dt>
            <dd className={styles.periodValue()}>{periodo.duracao}</dd>
          </div>
        </dl>
      ) : null}
    </article>
  );
};

/**
 * EXPORTS
 */
export { TimelinePostCard };
