/**
 * IMPORTS
 */
import { Skeleton } from "@/shared/components/ui/skeleton";
import { LINHAS_CARREGANDO } from "@/shared/components/ui/skeleton/constants";
import { Switch } from "@/shared/components/ui/switch";
import type { PostosListaProps } from "./interface";
import { postosListaVariants } from "./postos-lista.variants";

const PostosLista = ({ itens, isLoading, onAbrirPosto, onAlternarPosto }: PostosListaProps) => {
  const styles = postosListaVariants();

  if (isLoading) {
    return (
      <div className={styles.root()}>
        <ul className={styles.list()}>
          {Array.from({ length: LINHAS_CARREGANDO }, (_, indice) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: placeholders fixos, sem identidade
            <li key={indice} className={styles.row()}>
              <Skeleton className="h-4 w-56" />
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
        <p className={styles.empty()}>Nenhum posto cadastrado.</p>
      </div>
    );
  }

  return (
    <div className={styles.root()}>
      <ul className={styles.list()}>
        {itens.map((posto) => (
          <li key={posto.id} className={styles.row()}>
            <button type="button" className={styles.info()} onClick={() => onAbrirPosto(posto.id)}>
              <span className={styles.nameLine()}>
                <span className={styles.name()}>{posto.nome}</span>
                {posto.isConveniado ? <span className={styles.badge()}>Conveniado</span> : null}
              </span>
              <span className={styles.details()}>
                {posto.bandeira} · {posto.local}
              </span>
            </button>
            <Switch
              checked={posto.isAtivo}
              onCheckedChange={(ativo) => onAlternarPosto(posto.id, ativo)}
              label={`${posto.isAtivo ? "Desativar" : "Ativar"} ${posto.nome}`}
              disabled={posto.isAlterando}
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
export { PostosLista };
