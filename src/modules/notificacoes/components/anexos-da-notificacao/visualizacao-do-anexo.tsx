/**
 * IMPORTS
 */
import { visualizacaoDoAnexoVariants } from "./anexos-da-notificacao.variants";
import type { VisualizacaoDoAnexoProps } from "./interface";

// A foto, o player de vídeo ou o de áudio. O PDF só tem o link "Visualizar", que abre em outra aba.
const VisualizacaoDoAnexo = ({
  anexo: { tipo, nome, href },
  isFalha,
  onFalha,
  onAmpliar,
}: VisualizacaoDoAnexoProps) => {
  const styles = visualizacaoDoAnexoVariants();

  if (tipo === "pdf") return null;

  // Ex.: vídeo de iPhone (.mov em HEVC), que o app toca e nem todo navegador abre.
  if (isFalha) {
    return (
      <p className={styles.failure()}>
        O navegador não conseguiu mostrar este arquivo.{" "}
        <a href={href} target="_blank" rel="noreferrer" className={styles.failureLink()}>
          Abrir o arquivo original
        </a>
      </p>
    );
  }

  if (tipo === "imagem") {
    return (
      <button type="button" onClick={onAmpliar} aria-label={`Ampliar ${nome}`} className={styles.imageButton()}>
        <img src={href} alt={nome} className={styles.image()} onError={onFalha} />
      </button>
    );
  }

  if (tipo === "video") {
    return (
      // biome-ignore lint/a11y/useMediaCaption: arquivo enviado pelo gestor, sem legenda.
      <video
        src={href}
        controls
        playsInline
        preload="metadata"
        aria-label={nome}
        className={styles.video()}
        onError={onFalha}
      />
    );
  }

  return (
    // biome-ignore lint/a11y/useMediaCaption: arquivo enviado pelo gestor, sem legenda.
    <audio src={href} controls preload="metadata" aria-label={nome} className={styles.audio()} onError={onFalha} />
  );
};

/**
 * EXPORTS
 */
export { VisualizacaoDoAnexo };
