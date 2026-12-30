/**
 * IMPORTS
 */
import type { Control, FieldPath, FieldValues } from "react-hook-form";

type FileInputProps = {
  label: string;
  /** Tipos aceitos pelo seletor do navegador (ex.: "application/pdf"). */
  accept: string;
  placeholder: string;
  arquivo: File | null;
  onSelecionar: (arquivo: File | null) => void;
  error?: string;
  disabled?: boolean;
};

type FileInputControlledProps<T extends FieldValues> = Omit<FileInputProps, "arquivo" | "onSelecionar" | "error"> & {
  name: FieldPath<T>;
  control: Control<T>;
};

/**
 * EXPORTS
 */
export type { FileInputControlledProps, FileInputProps };
