/**
 * IMPORTS
 */
import type { PageHeaderProps } from "./interface";
import { pageHeaderVariants } from "./page-header.variants";

const PageHeader = ({ title, subtitle, aside }: PageHeaderProps) => {
  const styles = pageHeaderVariants();

  return (
    <header className={styles.root()}>
      <div>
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
