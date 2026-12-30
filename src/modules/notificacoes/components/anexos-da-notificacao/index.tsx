/**
 * IMPORTS
 */
import { ICONE_POR_TIPO } from "@/modules/notificacoes/components/anexos-campo/constants";
import { anexosDaNotificacaoVariants } from "./anexos-da-notificacao.variants";
import type { AnexosDaNotificacaoProps } from "./interface";
import { VisualizacaoDoAnexo } from "./visualizacao-do-anexo";

// Os arquivos que o motorista recebeu, para ver e ouvir aqui mesmo.
const AnexosDaNotificacao = ({ anexos }: AnexosDaNotificacaoProps) => {
  const styles = anexosDaNotificacaoVariants();

  if (anexos.length === 0) return <p className={styles.empty()}>Sem anexo.</p>;

  return (
    <ul className={styles.root()}>
      {anexos.map((anexo) => {
        const Icone = ICONE_POR_TIPO[anexo.tipo];
        return (
          <li key={anexo.id} className={styles.item()}>
            <div className={styles.header()}>
              <Icone size={20} className={styles.icon()} aria-hidden />
              <div className={styles.texts()}>
                <span className={styles.name()}>{anexo.nome}</span>
                <span className={styles.detail()}>{anexo.detalhe}</span>
              </div>
              <a
                href={anexo.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`Abrir ${anexo.nome} em outra aba`}
                className={styles.link()}
              >
                Abrir
              </a>
            </div>
            <VisualizacaoDoAnexo anexo={anexo} />
          </li>
        );
      })}
    </ul>
  );
};

/**
 * EXPORTS
 */
export { AnexosDaNotificacao };
