/**
 * IMPORTS
 */
import { Controller, type FieldValues } from "react-hook-form";
import { FileInput } from "./index";
import type { FileInputControlledProps } from "./interface";

// FileInput ligado ao react-hook-form: o valor é o File escolhido, ou null.
const FileInputControlled = <T extends FieldValues>({ name, control, ...props }: FileInputControlledProps<T>) => {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <FileInput
          {...props}
          arquivo={field.value ?? null}
          onSelecionar={field.onChange}
          error={fieldState.error?.message}
        />
      )}
    />
  );
};

/**
 * EXPORTS
 */
export { FileInputControlled };
