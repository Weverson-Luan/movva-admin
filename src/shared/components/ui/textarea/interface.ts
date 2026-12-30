/**
 * IMPORTS
 */
import type { ComponentProps } from "react";
import type { Control, FieldPath, FieldValues } from "react-hook-form";

type TextareaProps = Omit<ComponentProps<"textarea">, "value"> & {
  label: string;
  value: string;
  error?: string;
  /** Limite de caracteres: trava a digitação e mostra o contador. */
  maxLength?: number;
};

type TextareaControlledProps<T extends FieldValues> = Omit<TextareaProps, "name" | "value" | "onChange" | "error"> & {
  name: FieldPath<T>;
  control: Control<T>;
};

/**
 * EXPORTS
 */
export type { TextareaControlledProps, TextareaProps };
