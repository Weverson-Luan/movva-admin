/**
 * IMPORTS
 */
import { useId } from "react";
import { Button } from "@/shared/components/ui/button";
import { useDialogNativo } from "@/shared/utils/use-dialog-nativo";
import { confirmDialogVariants } from "./confirm-dialog.variants";
import type { ConfirmDialogProps } from "./interface";

// Pergunta de confirmação em modal (sair, excluir...), com conteúdo extra opcional (ex.: um campo).
// Enquanto confirma, não fecha.
const ConfirmDialog = ({
  aberto,
  titulo,
  descricao,
  textoConfirmar,
  textoCancelar = "Cancelar",
  tom = "primary",
  isConfirmando = false,
  onConfirmar,
  onCancelar,
  children,
}: ConfirmDialogProps) => {
  const styles = confirmDialogVariants();
  const tituloId = useId();
  const descricaoId = useId();
  const dialog = useDialogNativo(aberto, onCancelar, isConfirmando);

  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: o clique só fecha pelo fundo; no teclado o Esc faz o mesmo (onCancel).
    <dialog
      ref={dialog.ref}
      className={styles.root()}
      aria-labelledby={tituloId}
      aria-describedby={descricaoId}
      onCancel={dialog.onCancel}
      onClick={dialog.onClick}
    >
      <div className={styles.content()}>
        <h2 id={tituloId} className={styles.title()}>
          {titulo}
        </h2>
        <p id={descricaoId} className={styles.description()}>
          {descricao}
        </p>
        {children}
      </div>
      <div className={styles.actions()}>
        <Button appearance="ghost" onClick={onCancelar} disabled={isConfirmando} autoFocus>
          {textoCancelar}
        </Button>
        <Button appearance={tom} onClick={onConfirmar} isLoading={isConfirmando}>
          {textoConfirmar}
        </Button>
      </div>
    </dialog>
  );
};

/**
 * EXPORTS
 */
export { ConfirmDialog };
