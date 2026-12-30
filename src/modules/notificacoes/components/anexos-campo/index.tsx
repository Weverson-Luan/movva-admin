/**
 * IMPORTS
 */
import { Paperclip, Trash2 } from "lucide-react";
import { type ChangeEvent, useId } from "react";
import { anexosCampoVariants } from "./anexos-campo.variants";
import { ICONE_POR_TIPO } from "./constants";
import type { AnexosCampoProps } from "./interface";

// Escolha de um ou mais arquivos e a lista do que vai junto, na ordem em que o motorista vê.
const AnexosCampo = ({
  anexos,
  extensoesAceitas,
  isLendo,
  isCheio,
  erro,
  onEscolher,
  onRemover,
  disabled,
}: AnexosCampoProps) => {
  const inputId = useId();
  const errorId = `${inputId}-erro`;
  const isBloqueado = disabled || isLendo || isCheio;
  const styles = anexosCampoVariants({ state: isBloqueado ? "blocked" : erro ? "error" : "default" });

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const arquivos = [...(event.target.files ?? [])];
    if (arquivos.length > 0) onEscolher(arquivos);
    // Limpa o campo nativo: escolher o mesmo arquivo de novo volta a disparar a mudança.
    event.target.value = "";
  };

  const textoDoCampo = () => {
    if (isLendo) return "Lendo os arquivos…";
    return isCheio ? "Limite de anexos atingido" : "Escolher arquivos";
  };

  return (
    <div className={styles.root()}>
      <label htmlFor={inputId} className={styles.picker()}>
        <Paperclip size={18} aria-hidden />
        {textoDoCampo()}
        <input
          id={inputId}
          type="file"
          multiple
          accept={extensoesAceitas}
          className="sr-only"
          aria-invalid={erro !== null}
          aria-describedby={erro ? errorId : undefined}
          disabled={isBloqueado}
          onChange={handleChange}
        />
      </label>

      {erro ? (
        <p id={errorId} role="alert" className={styles.error()}>
          {erro}
        </p>
      ) : null}

      {anexos.length > 0 ? (
        <ul className={styles.list()}>
          {anexos.map(({ id, tipo, nome, detalhe }) => {
            const Icone = ICONE_POR_TIPO[tipo];
            return (
              <li key={id} className={styles.item()}>
                <Icone size={20} className={styles.icon()} aria-hidden />
                <div className={styles.texts()}>
                  <span className={styles.name()}>{nome}</span>
                  <span className={styles.detail()}>{detalhe}</span>
                </div>
                <button
                  type="button"
                  className={styles.remove()}
                  aria-label={`Remover ${nome}`}
                  disabled={disabled}
                  onClick={() => onRemover(id)}
                >
                  <Trash2 size={16} aria-hidden />
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
};

/**
 * EXPORTS
 */
export { AnexosCampo };
