/**
 * IMPORTS
 */
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { InputControlled } from "@/shared/components/ui/input/input-controlled";
import { entregasCamposVariants } from "./entregas-campos.variants";
import type { EntregasCamposProps } from "./interface";

// As entregas da viagem, na ordem em que o motorista vai passar: adicionar, remover e reordenar.
const EntregasCampos = ({ control, entregas, disabled, onAdicionar, onRemover, onMover }: EntregasCamposProps) => {
  const styles = entregasCamposVariants();

  return (
    <div className={styles.root()}>
      {entregas.length === 0 ? <p className={styles.empty()}>Viagem sem entregas.</p> : null}

      {entregas.map((entregaId, posicao) => (
        <fieldset key={entregaId} className={styles.item()} disabled={disabled}>
          <div className={styles.header()}>
            <span className={styles.title()}>Entrega {posicao + 1}</span>
            <div className={styles.actions()}>
              <button
                type="button"
                className={styles.iconButton()}
                aria-label={`Subir entrega ${posicao + 1}`}
                disabled={posicao === 0}
                onClick={() => onMover(posicao, posicao - 1)}
              >
                <ArrowUp size={16} aria-hidden />
              </button>
              <button
                type="button"
                className={styles.iconButton()}
                aria-label={`Descer entrega ${posicao + 1}`}
                disabled={posicao === entregas.length - 1}
                onClick={() => onMover(posicao, posicao + 1)}
              >
                <ArrowDown size={16} aria-hidden />
              </button>
              <button
                type="button"
                className={styles.iconButton()}
                aria-label={`Remover entrega ${posicao + 1}`}
                onClick={() => onRemover(posicao)}
              >
                <Trash2 size={16} aria-hidden />
              </button>
            </div>
          </div>
          <div className={styles.fields()}>
            <InputControlled
              control={control}
              name={`paradas.${posicao}.cliente`}
              label="Cliente"
              placeholder="Ex.: Atacadão Betim"
            />
            <InputControlled
              control={control}
              name={`paradas.${posicao}.endereco`}
              label="Endereço (opcional)"
              placeholder="Ex.: Av. Marco Túlio Isaac, 1000 - Betim/MG"
            />
            <InputControlled
              control={control}
              name={`paradas.${posicao}.coordenadas`}
              label="Coordenadas (opcional)"
              placeholder="-19.9678, -44.1983"
            />
          </div>
        </fieldset>
      ))}

      <div>
        <Button appearance="ghost" onClick={onAdicionar} disabled={disabled}>
          <Plus size={18} aria-hidden />
          Adicionar entrega
        </Button>
      </div>
    </div>
  );
};

/**
 * EXPORTS
 */
export { EntregasCampos };
