/**
 * IMPORTS
 */
import { Skeleton } from "@/shared/components/ui/skeleton";
import { LINHAS_CARREGANDO } from "@/shared/components/ui/skeleton/constants";
import { Switch } from "@/shared/components/ui/switch";
import { formasPagamentoListaVariants } from "./formas-pagamento-lista.variants";
import type { FormasPagamentoListaProps } from "./interface";

const FormasPagamentoLista = ({ itens, isLoading, onAlternarForma }: FormasPagamentoListaProps) => {
  const styles = formasPagamentoListaVariants();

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
        <p className={styles.empty()}>Nenhuma forma de pagamento encontrada.</p>
      </div>
    );
  }

  return (
    <div className={styles.root()}>
      <ul className={styles.list()}>
        {itens.map((item) => (
          <li key={item.forma} className={styles.row()}>
            <span className={styles.name()}>
              {item.nome}
              {item.isDaEmpresa ? <span className={styles.badge()}>Da empresa</span> : null}
            </span>
            <Switch
              checked={item.isAtiva}
              onCheckedChange={(ativo) => onAlternarForma(item.forma, ativo)}
              label={`${item.isAtiva ? "Desligar" : "Ligar"} ${item.nome}`}
              disabled={item.isAlterando}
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
export { FormasPagamentoLista };
