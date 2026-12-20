/**
 * IMPORTS
 */
import { Button } from "@/shared/components/ui/button";
import { historicoCelulaVariants } from "./historico-tabela.variants";
import type { HistoricoCelulaProps } from "./interface";

// Texto, selo (com `tom`), link que abre em outra aba (com `href`) ou botões (com `acoes`).
const HistoricoCelula = ({ celula }: HistoricoCelulaProps) => {
  const { texto, tom, href, isPrincipal, acoes } = celula;
  const styles = historicoCelulaVariants({ tom, isPrincipal });

  if (acoes) {
    return (
      <fieldset aria-label={texto} className={styles.actions()}>
        {acoes.map((acao) => (
          <Button key={acao.rotulo} type="button" size="sm" appearance={acao.aparencia} onClick={acao.onClick}>
            {acao.rotulo}
          </Button>
        ))}
      </fieldset>
    );
  }

  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={styles.link()}>
        {texto}
      </a>
    );
  }

  if (tom) return <span className={styles.badge()}>{texto}</span>;

  return (
    <span className={styles.text()} title={texto}>
      {texto}
    </span>
  );
};

/**
 * EXPORTS
 */
export { HistoricoCelula };
