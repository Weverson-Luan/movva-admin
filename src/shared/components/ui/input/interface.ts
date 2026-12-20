/**
 * IMPORTS
 */
import type { ComponentProps, ReactNode } from "react";
import type { Control, FieldPath, FieldValues } from "react-hook-form";

type InputProps = ComponentProps<"input"> & {
  label: string;
  error?: string;
  /** Ícone à esquerda do campo. */
  icon?: ReactNode;
  /** Botão/ícone à direita (ex.: mostrar senha). */
  trailing?: ReactNode;
};

type InputControlledProps<T extends FieldValues> = Omit<InputProps, "name" | "value" | "onChange" | "error"> & {
  name: FieldPath<T>;
  control: Control<T>;
  /** Máscara aplicada a cada digitação (ex.: CPF, telefone); o valor guardado é o formatado. */
  formatar?: (valor: string) => string;
};

/**
 * EXPORTS
 */
export type { InputControlledProps, InputProps };
