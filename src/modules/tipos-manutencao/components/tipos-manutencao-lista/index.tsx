/**
 * IMPORTS
 */
import { Skeleton } from "@/shared/components/ui/skeleton";
import { LINHAS_CARREGANDO } from "@/shared/components/ui/skeleton/constants";
import { Switch } from "@/shared/components/ui/switch";
import { CATEGORIA_LABEL } from "./constants";
import type { TiposManutencaoListaProps } from "./interface";
import { categoriaBadgeVariants, tiposManutencaoListaVariants } from "./tipos-manutencao-lista.variants";

const TiposManutencaoLista = ({ itens, isLoading, onAlternarTipo }: TiposManutencaoListaProps) => {
  const styles = tiposManutencaoListaVariants();

  if (isLoading) {
    return (
      <div className={styles.root()}>
        <ul className={styles.list()}>
          {Array.from({ length: LINHAS_CARREGANDO }, (_, indice) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: placeholders fixos, sem identidade
            <li key={indice} className={styles.row()}>
              <Skeleton className="h-4 w-48" />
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
        <p className={styles.empty()}>Nenhum tipo de manutenção cadastrado.</p>
      </div>
    );
  }

  return (
    <div className={styles.root()}>
      <ul className={styles.list()}>
        {itens.map((tipo) => (
          <li key={tipo.id} className={styles.row()}>
            <div className={styles.info()}>
              <div className={styles.nameLine()}>
                <span className={styles.name()}>{tipo.nome}</span>
                <span className={categoriaBadgeVariants({ categoria: tipo.categoria })}>
                  {CATEGORIA_LABEL[tipo.categoria]}
                </span>
                {tipo.isDaEmpresa ? <span className={styles.badge()}>Da empresa</span> : null}
              </div>
              {tipo.descricao ? <p className={styles.description()}>{tipo.descricao}</p> : null}
              {tipo.isDesativadoNoSistema ? <p className={styles.note()}>Desativado no sistema</p> : null}
            </div>
            <Switch
              checked={tipo.isAtivoNaEmpresa}
              onCheckedChange={(ativo) => onAlternarTipo(tipo.id, ativo)}
              label={`${tipo.isAtivoNaEmpresa ? "Desligar" : "Ligar"} ${tipo.nome}`}
              disabled={tipo.isDesativadoNoSistema || tipo.isAlterando}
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
export { TiposManutencaoLista };
