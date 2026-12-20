/**
 * IMPORTS
 */
import { Card, CardHeader } from "@/shared/components/ui/card";
import { Pagination } from "@/shared/components/ui/pagination";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { HistoricoCelula } from "./historico-celula";
import { historicoTabelaVariants } from "./historico-tabela.variants";
import type { HistoricoTabelaProps } from "./interface";

const HistoricoTabela = ({
  titulo,
  descricao,
  colunas,
  linhas,
  isLoading,
  mensagemVazia,
  paginacao,
}: HistoricoTabelaProps) => {
  const styles = historicoTabelaVariants({ isTrocandoPagina: paginacao.isTrocandoPagina });

  const renderLinhas = () => {
    if (isLoading) {
      // Uma página cheia de linhas fantasma: a tabela já aparece no tamanho final.
      return Array.from({ length: paginacao.limite }, (_, indice) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: placeholders fixos, sem identidade
        <tr key={indice} className={styles.row()}>
          {colunas.map((coluna) => (
            <td key={coluna} className={styles.cell()}>
              <Skeleton className={styles.skeleton()} />
            </td>
          ))}
        </tr>
      ));
    }

    if (linhas.length === 0) {
      return (
        <tr>
          <td colSpan={colunas.length} className={styles.empty()}>
            {mensagemVazia}
          </td>
        </tr>
      );
    }

    return linhas.map((linha) => (
      <tr key={linha.id} className={styles.row()}>
        {linha.celulas.map((celula, indice) => (
          <td key={colunas[indice]} className={styles.cell()}>
            <HistoricoCelula celula={celula} />
          </td>
        ))}
      </tr>
    ));
  };

  return (
    <Card>
      <CardHeader title={titulo} description={descricao} />
      <div className={styles.root()}>
        <table className={styles.table()}>
          <thead>
            <tr>
              {colunas.map((coluna) => (
                <th key={coluna} scope="col" className={styles.headCell()}>
                  {coluna}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className={styles.body()}>{renderLinhas()}</tbody>
        </table>
      </div>
      <div className={styles.footer()}>
        <Pagination {...paginacao} />
      </div>
    </Card>
  );
};

/**
 * EXPORTS
 */
export { HistoricoTabela };
