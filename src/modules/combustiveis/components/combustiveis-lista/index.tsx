/**
 * IMPORTS
 */
import { Skeleton } from "@/shared/components/ui/skeleton";
import { LINHAS_CARREGANDO } from "@/shared/components/ui/skeleton/constants";
import { Switch } from "@/shared/components/ui/switch";
import { combustiveisListaVariants } from "./combustiveis-lista.variants";
import type { CombustiveisListaProps } from "./interface";

const CombustiveisLista = ({ itens, isLoading, onAlternarCombustivel }: CombustiveisListaProps) => {
  const styles = combustiveisListaVariants();

  if (isLoading) {
    return (
      <div className={styles.root()}>
        <ul className={styles.list()}>
          {Array.from({ length: LINHAS_CARREGANDO }, (_, indice) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: placeholders fixos, sem identidade
            <li key={indice} className={styles.row()}>
              <Skeleton className="h-4 w-40" />
              <Skeleton className="h-6 w-11 rounded-full" />
            </li>
          ))}
        </ul>
      </div>
    );
  }

  if (itens.length === 0) {
    return (
      <div className={styles.root()}>
        <p className={styles.empty()}>Nenhum combustível cadastrado.</p>
      </div>
    );
  }

  return (
    <div className={styles.root()}>
      <ul className={styles.list()}>
        {itens.map((combustivel) => (
          <li key={combustivel.id} className={styles.row()}>
            <div className={styles.info()}>
              <div className={styles.nameLine()}>
                <span className={styles.name()}>{combustivel.nome}</span>
                <span className={styles.badge()}>{combustivel.unidadeLabel}</span>
              </div>
              {combustivel.descricao ? <p className={styles.description()}>{combustivel.descricao}</p> : null}
            </div>
            <Switch
              checked={combustivel.isAtivo}
              onCheckedChange={(ativo) => onAlternarCombustivel(combustivel.id, ativo)}
              label={`${combustivel.isAtivo ? "Desativar" : "Ativar"} ${combustivel.nome}`}
              disabled={combustivel.isAlterando}
            />
          </li>
        ))}
      </ul>
    </div>
  );
};

/**
 * EXPORTS
 */
export { CombustiveisLista };
