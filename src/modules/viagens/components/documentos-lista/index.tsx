/**
 * IMPORTS
 */
import { Trash2 } from "lucide-react";
import { documentosListaVariants } from "./documentos-lista.variants";
import type { DocumentosListaProps } from "./interface";

// Os documentos da viagem, com o link do PDF já enviado ou o nome do que ainda vai.
const DocumentosLista = ({ documentos, onRemover }: DocumentosListaProps) => {
  const styles = documentosListaVariants();

  if (documentos.length === 0) return <p className={styles.empty()}>Nenhum documento.</p>;

  return (
    <ul className={styles.root()}>
      {documentos.map(({ id, titulo, destino, textoArquivo, href }) => (
        <li key={id} className={styles.item()}>
          <div className={styles.texts()}>
            <span className={styles.title()}>{titulo}</span>
            <span className={styles.detail()}>{destino}</span>
          </div>
          <div className={styles.actions()}>
            {href ? (
              <a href={href} target="_blank" rel="noreferrer" className={styles.link()}>
                {textoArquivo}
              </a>
            ) : (
              <span className={styles.file()}>{textoArquivo ?? "Sem PDF"}</span>
            )}
            {onRemover ? (
              <button
                type="button"
                className={styles.remove()}
                aria-label={`Remover ${titulo}`}
                onClick={() => onRemover(id)}
              >
                <Trash2 size={16} aria-hidden />
              </button>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  );
};

/**
 * EXPORTS
 */
export { DocumentosLista };
