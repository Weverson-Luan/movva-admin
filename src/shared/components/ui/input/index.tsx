/**
 * IMPORTS
 */
import { useId } from "react";
import { inputVariants } from "./input.variants";
import type { InputProps } from "./interface";

const Input = ({ label, error, icon, trailing, id, className, ...props }: InputProps) => {
  const fallbackId = useId();
  const inputId = id ?? fallbackId;
  const errorId = `${inputId}-erro`;
  const styles = inputVariants({ state: error ? "error" : "default" });

  return (
    <div className={styles.root({ className })}>
      <label htmlFor={inputId} className={styles.label()}>
        {label}
      </label>
      <div className={styles.field()}>
        {icon}
        <input
          id={inputId}
          className={styles.input()}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          {...props}
        />
        {trailing}
      </div>
      {error ? (
        <p id={errorId} className={styles.error()}>
          {error}
        </p>
      ) : null}
    </div>
  );
};

/**
 * EXPORTS
 */
export { Input };
