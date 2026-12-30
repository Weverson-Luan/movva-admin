/**
 * IMPORTS
 */
import { Controller, type FieldValues } from "react-hook-form";
import { Textarea } from "./index";
import type { TextareaControlledProps } from "./interface";

// Textarea ligada ao react-hook-form: valor, mudança, foco e erro vêm do `control`.
const TextareaControlled = <T extends FieldValues>({ name, control, ...props }: TextareaControlledProps<T>) => {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Textarea
          {...props}
          ref={field.ref}
          name={field.name}
          value={field.value ?? ""}
          onChange={field.onChange}
          onBlur={field.onBlur}
          error={fieldState.error?.message}
        />
      )}
    />
  );
};

/**
 * EXPORTS
 */
export { TextareaControlled };
