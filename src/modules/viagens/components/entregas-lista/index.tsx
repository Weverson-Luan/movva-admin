/**
 * IMPORTS
 */
import { AndamentoBadge } from "@/modules/viagens/components/andamento-badge";
import { entregasListaVariants } from "./entregas-lista.variants";
import type { EntregasListaProps } from "./interface";

// As entregas em ordem, com o que o motorista já registrou.
const EntregasLista = ({ entregas }: EntregasListaProps) => {
  const styles = entregasListaVariants();

  if (entregas.length === 0) return <p className={styles.empty()}>Viagem sem entregas.</p>;

  return (
    <ol className={styles.root()}>
      {entregas.map((entrega) => (
        <li key={entrega.id} className={styles.item()}>
          <span className={styles.order()}>{entrega.ordem}</span>
          <div className={styles.texts()}>
            <span className={styles.title()}>{entrega.cliente}</span>
            <span className={styles.detail()}>{entrega.endereco}</span>
            {entrega.resumoDaEntrega ? <span className={styles.detail()}>{entrega.resumoDaEntrega}</span> : null}
            <div className={styles.links()}>
              {entrega.hrefMapa ? (
                <a href={entrega.hrefMapa} target="_blank" rel="noreferrer" className={styles.link()}>
                  Ver no mapa
                </a>
              ) : null}
              {entrega.hrefComprovante ? (
                <a href={entrega.hrefComprovante} target="_blank" rel="noreferrer" className={styles.link()}>
                  Ver comprovante
                </a>
              ) : null}
            </div>
          </div>
          <AndamentoBadge andamento={entrega.andamento} />
        </li>
      ))}
    </ol>
  );
};

/**
 * EXPORTS
 */
export { EntregasLista };
