/**
 * IMPORTS
 */
import type { Control, FieldPath, FieldValues } from "react-hook-form";

type SwitchProps = {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  /** Texto lido pelo leitor de tela (o rótulo visível fica fora do componente). */
  label: string;
  disabled?: boolean;
};

type SwitchControlledProps<T extends FieldValues> = Omit<SwitchProps, "checked" | "onCheckedChange"> & {
  name: FieldPath<T>;
  control: Control<T>;
};

/**
 * EXPORTS
 */
export type { SwitchControlledProps, SwitchProps };
