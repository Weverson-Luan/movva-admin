/**
 * IMPORTS
 */
import { useState } from "react";
import { visualizacaoDoAnexoVariants } from "./anexos-da-notificacao.variants";
import type { VisualizacaoDoAnexoProps } from "./interface";

// A foto, o player de vídeo ou o de áudio. O PDF só tem o link, que abre em outra aba.
const VisualizacaoDoAnexo = ({ anexo: { tipo, nome, href } }: VisualizacaoDoAnexoProps) => {
  const [isFalha, setIsFalha] = useState(false);
  const styles = visualizacaoDoAnexoVariants();
  const handleFalha = () => setIsFalha(true);

  if (tipo === "pdf") return null;

  // Ex.: vídeo de iPhone (.mov em HEVC), que o app toca e nem todo navegador abre.
  if (isFalha) {
    return <p className={styles.failure()}>O navegador não conseguiu mostrar este arquivo. Tente pelo link “Abrir”.</p>;
  }

  if (tipo === "imagem") return <img src={href} alt={nome} className={styles.image()} onError={handleFalha} />;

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
        onError={handleFalha}
      />
    );
  }

  return (
    // biome-ignore lint/a11y/useMediaCaption: arquivo enviado pelo gestor, sem legenda.
    <audio src={href} controls preload="metadata" aria-label={nome} className={styles.audio()} onError={handleFalha} />
  );
};

/**
 * EXPORTS
 */
export { VisualizacaoDoAnexo };
