/**
 * IMPORTS
 */
import type { ComponentProps } from "react";
import type { Control, FieldPath, FieldValues } from "react-hook-form";

type SelectOption = {
  value: string;
  label: string;
};

type SelectProps = Omit<ComponentProps<"select">, "children" | "size"> & {
  label: string;
  options: SelectOption[];
  /** Primeira opção, sem valor (ex.: "Selecione"). */
  placeholder?: string;
  error?: string;
  /** "sm": compacto, para filtro em cabeçalho; padrão "md" (formulário). */
  size?: "sm" | "md";
  /** Rótulo só para leitor de tela (o contexto já diz o que é). */
  hideLabel?: boolean;
};

type SelectControlledProps<T extends FieldValues> = Omit<SelectProps, "name" | "value" | "onChange" | "error"> & {
  name: FieldPath<T>;
  control: Control<T>;
};

/**
 * EXPORTS
 */
export type { SelectControlledProps, SelectOption, SelectProps };
