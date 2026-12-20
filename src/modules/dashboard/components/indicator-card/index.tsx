/**
 * IMPORTS
 */
import { ICONE_POR_METRICA } from "./constants";
import { indicatorCardVariants } from "./indicator-card.variants";
import type { IndicatorCardProps } from "./interface";

const IndicatorCard = ({ indicador }: IndicatorCardProps) => {
  const { metrica, titulo, valor, variacao, tendencia } = indicador;
  const styles = indicatorCardVariants({ metrica, tendencia });
  const Icone = ICONE_POR_METRICA[metrica];

  return (
    <article className={styles.root()}>
      <div className={styles.header()}>
        <h3 className={styles.title()}>{titulo}</h3>
        <span className={styles.iconBox()}>
          <Icone size={18} aria-hidden />
        </span>
      </div>
      <p className={styles.value()}>{valor}</p>
      <p className={styles.footer()}>
        <span className={styles.variation()}>{variacao}</span>
        vs semana passada
      </p>
    </article>
  );
};

/**
 * EXPORTS
 */
export { IndicatorCard };
