/**
 * IMPORTS
 */
import { AnexoItem } from "./anexo-item";
import { anexosDaNotificacaoVariants } from "./anexos-da-notificacao.variants";
import type { AnexosDaNotificacaoProps } from "./interface";

// Os arquivos que o motorista recebeu, para ver e ouvir aqui mesmo.
const AnexosDaNotificacao = ({ anexos }: AnexosDaNotificacaoProps) => {
  const styles = anexosDaNotificacaoVariants();

  if (anexos.length === 0) return <p className={styles.empty()}>Sem anexo.</p>;

  return (
    <ul className={styles.root()}>
      {anexos.map((anexo) => (
        <AnexoItem key={anexo.id} anexo={anexo} />
      ))}
    </ul>
  );
};

/**
 * EXPORTS
 */
export { AnexosDaNotificacao };
