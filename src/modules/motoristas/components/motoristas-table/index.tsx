/**
 * IMPORTS
 */
import { SituacaoBadge } from "@/modules/motoristas/components/situacao-badge";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { LINHAS_CARREGANDO } from "@/shared/components/ui/skeleton/constants";
import { COLUNAS } from "./constants";
import type { MotoristasTableProps } from "./interface";
import { motoristasTableVariants } from "./motoristas-table.variants";

const MotoristasTable = ({ itens, isLoading, onAbrirMotorista }: MotoristasTableProps) => {
  const styles = motoristasTableVariants();

  return (
    <div className={styles.root()}>
      <table className={styles.table()}>
        <thead>
          <tr>
            {COLUNAS.map((coluna) => (
              <th key={coluna} scope="col" className={styles.headCell()}>
                {coluna}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {isLoading ? (
            Array.from({ length: LINHAS_CARREGANDO }, (_, indice) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: placeholders fixos, sem identidade
              <tr key={indice} className={styles.row()}>
                {COLUNAS.map((coluna) => (
                  <td key={coluna} className={styles.cell()}>
                    <Skeleton className="h-4 w-24" />
                  </td>
                ))}
              </tr>
            ))
          ) : itens.length === 0 ? (
            <tr>
              <td colSpan={COLUNAS.length} className={styles.empty()}>
                Nenhum motorista cadastrado ainda.
              </td>
            </tr>
          ) : (
            itens.map((motorista) => (
              // Clique na linha é atalho do mouse; no teclado, o nome é um botão que faz o mesmo.
              <tr key={motorista.id} className={styles.clickableRow()} onClick={() => onAbrirMotorista(motorista.id)}>
                <td className={styles.cell()}>
                  <button
                    type="button"
                    className={styles.nameButton()}
                    onClick={(event) => {
                      // A linha também abre: sem isso, o clique no nome abriria duas vezes.
                      event.stopPropagation();
                      onAbrirMotorista(motorista.id);
                    }}
                  >
                    {motorista.nome}
                  </button>
                </td>
                <td className={styles.mutedCell()}>{motorista.matricula}</td>
                <td className={styles.mutedCell()}>{motorista.cnh}</td>
                <td className={styles.mutedCell()}>{motorista.admissao}</td>
                <td className={styles.cell()}>
                  <SituacaoBadge situacao={motorista.situacao} />
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

/**
 * EXPORTS
 */
export { MotoristasTable };
