/**
 * IMPORTS
 */
import { useId } from "react";
import type { TextareaProps } from "./interface";
import { textareaVariants } from "./textarea.variants";

const Textarea = ({ label, value, error, maxLength, id, className, ...props }: TextareaProps) => {
  const fallbackId = useId();
  const textareaId = id ?? fallbackId;
  const errorId = `${textareaId}-erro`;
  const styles = textareaVariants({ state: error ? "error" : "default" });

  return (
    <div className={styles.root({ className })}>
      <label htmlFor={textareaId} className={styles.label()}>
        {label}
      </label>
      <textarea
        id={textareaId}
        className={styles.textarea()}
        value={value}
        maxLength={maxLength}
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined}
        {...props}
      />
      <div className={styles.footer()}>
        {error ? (
          <p id={errorId} className={styles.error()}>
            {error}
          </p>
        ) : null}
        {maxLength !== undefined ? (
          <span className={styles.counter()}>
            {value.length}/{maxLength}
          </span>
        ) : null}
      </div>
    </div>
  );
};

/**
 * EXPORTS
 */
export { Textarea };
