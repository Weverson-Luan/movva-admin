/**
 * IMPORTS
 */
import { Paperclip, X } from "lucide-react";
import { type ChangeEvent, useId } from "react";
import { fileInputVariants } from "./file-input.variants";
import type { FileInputProps } from "./interface";

// Escolha de um arquivo: mostra o nome e deixa tirar.
const FileInput = ({ label, accept, placeholder, arquivo, onSelecionar, error, disabled }: FileInputProps) => {
  const inputId = useId();
  const errorId = `${inputId}-erro`;
  const styles = fileInputVariants({ state: error ? "error" : "default", preenchido: arquivo !== null });

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const escolhido = event.target.files?.[0];
    if (escolhido) onSelecionar(escolhido);
    // Limpa o campo nativo: escolher o mesmo arquivo de novo volta a disparar a mudança.
    event.target.value = "";
  };

  return (
    <div className={styles.root()}>
      <span className={styles.label()}>{label}</span>
      <div className={styles.field()}>
        <label htmlFor={inputId} className={styles.picker()}>
          <Paperclip size={16} className="shrink-0" aria-hidden />
          <span className={styles.name()}>{arquivo?.name ?? placeholder}</span>
          <input
            id={inputId}
            type="file"
            accept={accept}
            className="sr-only"
            aria-label={label}
            aria-invalid={!!error}
            aria-describedby={error ? errorId : undefined}
            disabled={disabled}
            onChange={handleChange}
          />
        </label>
        {arquivo ? (
          <button
            type="button"
            className={styles.clear()}
            aria-label={`Tirar ${arquivo.name}`}
            disabled={disabled}
            onClick={() => onSelecionar(null)}
          >
            <X size={16} aria-hidden />
          </button>
        ) : null}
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
export { FileInput };
