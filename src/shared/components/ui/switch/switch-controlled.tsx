/**
 * IMPORTS
 */
import { Controller, type FieldValues } from "react-hook-form";
import { Switch } from "./index";
import type { SwitchControlledProps } from "./interface";

// Switch ligado ao react-hook-form: o valor (booleano) e a mudança vêm do `control`.
const SwitchControlled = <T extends FieldValues>({ name, control, ...props }: SwitchControlledProps<T>) => {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => <Switch {...props} checked={Boolean(field.value)} onCheckedChange={field.onChange} />}
    />
  );
};

/**
 * EXPORTS
 */
export { SwitchControlled };
