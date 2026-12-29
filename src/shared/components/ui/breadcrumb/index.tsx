/**
 * IMPORTS
 */
import { ChevronRight } from "lucide-react";
import { Link } from "react-router";
import { breadcrumbVariants } from "./breadcrumb.variants";
import type { BreadcrumbProps } from "./interface";

// Trilha de navegação: mostra onde a página está e leva de volta às anteriores.
const Breadcrumb = ({ passos }: BreadcrumbProps) => {
  const styles = breadcrumbVariants();
  const ultimo = passos.length - 1;

  return (
    <nav aria-label="Trilha de navegação">
      <ol className={styles.list()}>
        {passos.map(({ label, path }, indice) => (
          <li key={path ?? `${indice}-${label}`} className={styles.step()}>
            {indice > 0 ? <ChevronRight size={14} className={styles.separator()} aria-hidden /> : null}
            {path ? (
              <Link to={path} className={styles.link()}>
                {label}
              </Link>
            ) : (
              <span
                className={indice === ultimo ? styles.current() : undefined}
                aria-current={indice === ultimo ? "page" : undefined}
              >
                {label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

/**
 * EXPORTS
 */
export { Breadcrumb };
