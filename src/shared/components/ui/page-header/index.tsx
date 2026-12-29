/**
 * IMPORTS
 */
import { useLocation } from "react-router";
import { Breadcrumb } from "@/shared/components/ui/breadcrumb";
import { montarTrilha } from "@/shared/presentation/routes/trilha";
import type { PageHeaderProps } from "./interface";
import { pageHeaderVariants } from "./page-header.variants";

// Título da página, com a trilha até ela (Dashboard › Abastecimento › Postos) em cima.
const PageHeader = ({ title, subtitle, aside }: PageHeaderProps) => {
  const styles = pageHeaderVariants();
  const { pathname } = useLocation();
  const trilha = montarTrilha(pathname, title);

  return (
    <header className={styles.root()}>
      <div>
        {trilha.length > 0 ? (
          <div className={styles.trail()}>
            <Breadcrumb passos={trilha} />
          </div>
        ) : null}
        <h1 className={styles.title()}>{title}</h1>
        {subtitle ? <p className={styles.subtitle()}>{subtitle}</p> : null}
      </div>
      {aside}
    </header>
  );
};

/**
 * EXPORTS
 */
export { PageHeader };
