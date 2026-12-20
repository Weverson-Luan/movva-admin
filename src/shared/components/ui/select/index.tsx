/**
 * IMPORTS
 */
import { useId } from "react";
import type { SelectProps } from "./interface";
import { selectVariants } from "./select.variants";

const Select = ({ label, options, placeholder, error, size, hideLabel, id, className, ...props }: SelectProps) => {
  const fallbackId = useId();
  const selectId = id ?? fallbackId;
  const errorId = `${selectId}-erro`;
  const styles = selectVariants({ state: error ? "error" : "default", size, hideLabel });

  return (
    <div className={styles.root({ className })}>
      <label htmlFor={selectId} className={styles.label()}>
        {label}
      </label>
      <div className={styles.field()}>
        <select
          id={selectId}
          className={styles.select()}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          {...props}
        >
          {placeholder !== undefined ? <option value="">{placeholder}</option> : null}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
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
export { Select };
