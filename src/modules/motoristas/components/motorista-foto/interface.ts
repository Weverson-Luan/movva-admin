/**
 * IMPORTS
 */

type MotoristaFotoProps = {
  nome: string;
  /** URL da foto; sem foto, mostra as iniciais. */
  foto: string | null;
  isEnviandoFoto: boolean;
  onSelecionarFoto: (arquivo: File) => void;
};

/**
 * EXPORTS
 */
export type { MotoristaFotoProps };
