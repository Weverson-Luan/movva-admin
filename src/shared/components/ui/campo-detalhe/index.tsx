/**
 * IMPORTS
 */
import { campoDetalheVariants, destaqueVariants } from "./campo-detalhe.variants";
import type { CampoDetalheProps } from "./interface";

// Um dado do detalhe: rótulo em cima, valor embaixo e, se houver, um selo de destaque.
const CampoDetalhe = ({ rotulo, valor, destaque }: CampoDetalheProps) => {
  const styles = campoDetalheVariants();

  return (
    <div className={styles.root()}>
      <dt className={styles.rotulo()}>{rotulo}</dt>
      <dd className={styles.linha()}>
        <span className={styles.valor()} title={valor}>
          {valor}
        </span>
        {destaque ? <span className={destaqueVariants({ tom: destaque.tom })}>{destaque.texto}</span> : null}
      </dd>
    </div>
  );
};

/**
 * EXPORTS
 */
export { CampoDetalhe };
