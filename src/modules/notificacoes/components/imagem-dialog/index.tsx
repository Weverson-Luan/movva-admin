/**
 * IMPORTS
 */
import { X } from "lucide-react";
import { useId } from "react";
import { useDialogNativo } from "@/shared/utils/use-dialog-nativo";
import { imagemDialogVariants } from "./imagem-dialog.variants";
import type { ImagemDialogProps } from "./interface";

// A foto ampliada, por cima da página. Fecha no X, no Esc ou clicando fora.
const ImagemDialog = ({ aberto, nome, href, onFechar }: ImagemDialogProps) => {
  const styles = imagemDialogVariants();
  const tituloId = useId();
  const dialog = useDialogNativo(aberto, onFechar);

  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: o clique só fecha pelo fundo; no teclado o Esc faz o mesmo (onCancel).
    <dialog
      ref={dialog.ref}
      className={styles.root()}
      aria-labelledby={tituloId}
      onCancel={dialog.onCancel}
      onClick={dialog.onClick}
    >
      <div className={styles.header()}>
        <h2 id={tituloId} className={styles.title()}>
          {nome}
        </h2>
        <button type="button" onClick={onFechar} aria-label="Fechar" className={styles.close()}>
          <X size={20} aria-hidden />
        </button>
      </div>
      <div className={styles.content()}>
        <img src={href} alt={nome} className={styles.image()} />
      </div>
    </dialog>
  );
};

/**
 * EXPORTS
 */
export { ImagemDialog };
