/**
 * IMPORTS
 */
import { Controller, type FieldValues } from "react-hook-form";
import { Input } from "./index";
import type { InputControlledProps } from "./interface";

// Input ligado ao react-hook-form: valor, mudança, foco e erro vêm do `control`.
// Com `formatar`, o texto digitado passa pela máscara antes de ir para o formulário.
const InputControlled = <T extends FieldValues>({ name, control, formatar, ...props }: InputControlledProps<T>) => {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Input
          {...props}
          ref={field.ref}
          name={field.name}
          value={field.value ?? ""}
          onChange={(event) => field.onChange(formatar ? formatar(event.target.value) : event.target.value)}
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
export { InputControlled };
