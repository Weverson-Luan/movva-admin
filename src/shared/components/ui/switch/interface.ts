/**
 * IMPORTS
 */

type SwitchProps = {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  /** Texto lido pelo leitor de tela (o rótulo visível fica fora do componente). */
  label: string;
  disabled?: boolean;
};

/**
 * EXPORTS
 */
export type { SwitchProps };
