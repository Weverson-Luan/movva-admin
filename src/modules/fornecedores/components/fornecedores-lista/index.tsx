/**
 * IMPORTS
 */
import { Skeleton } from "@/shared/components/ui/skeleton";
import { LINHAS_CARREGANDO } from "@/shared/components/ui/skeleton/constants";
import { Switch } from "@/shared/components/ui/switch";
import { fornecedoresListaVariants } from "./fornecedores-lista.variants";
import type { FornecedoresListaProps } from "./interface";

const FornecedoresLista = ({
  itens,
  isLoading,
  textoVazio,
  onAbrirFornecedor,
  onAlternarFornecedor,
}: FornecedoresListaProps) => {
  const styles = fornecedoresListaVariants();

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
        <p className={styles.empty()}>{textoVazio}</p>
      </div>
    );
  }

  return (
    <div className={styles.root()}>
      <ul className={styles.list()}>
        {itens.map((fornecedor) => (
          <li key={fornecedor.id} className={styles.row()}>
            <button type="button" className={styles.info()} onClick={() => onAbrirFornecedor(fornecedor.id)}>
              <span className={styles.nameLine()}>
                <span className={styles.name()}>{fornecedor.nome}</span>
                <span className={styles.badge()}>{fornecedor.ramo}</span>
              </span>
              <span className={styles.details()}>
                {fornecedor.cnpj} · {fornecedor.local}
              </span>
            </button>
            <Switch
              checked={fornecedor.isAtivo}
              onCheckedChange={(ativo) => onAlternarFornecedor(fornecedor.id, ativo)}
              label={`${fornecedor.isAtivo ? "Desativar" : "Ativar"} ${fornecedor.nome}`}
              disabled={fornecedor.isAlterando}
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
export { FornecedoresLista };
