/**
 * IMPORTS
 */
import { type MouseEvent, type SyntheticEvent, useEffect, useRef } from "react";

// Liga o <dialog> nativo ao estado `aberto`: o navegador cuida do foco, do Esc e da camada por cima.
// Esc e clique fora não fecham sozinhos; passam por `onCancelar` (quem manda é o estado do ViewModel).
const useDialogNativo = (aberto: boolean, onCancelar: () => void, bloqueado: boolean) => {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (aberto && !dialog.open) dialog.showModal();
    if (!aberto && dialog.open) dialog.close();
  }, [aberto]);

  const onCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault();
    if (!bloqueado) onCancelar();
  };

  // Clique no fundo escuro: o alvo é o próprio <dialog>, não o conteúdo.
  const onClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget && !bloqueado) onCancelar();
  };

  return { ref, onCancel, onClick };
};

/**
 * EXPORTS
 */
export { useDialogNativo };
