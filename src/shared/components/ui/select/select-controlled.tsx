/**
 * IMPORTS
 */
import { Controller, type FieldValues } from "react-hook-form";
import { Select } from "./index";
import type { SelectControlledProps } from "./interface";

// Select ligado ao react-hook-form: valor, mudança, foco e erro vêm do `control`.
const SelectControlled = <T extends FieldValues>({ name, control, ...props }: SelectControlledProps<T>) => {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Select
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
export { SelectControlled };
