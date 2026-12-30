/**
 * IMPORTS
 */
import { Pencil } from "lucide-react";
import type { MouseEvent } from "react";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { LINHAS_CARREGANDO } from "@/shared/components/ui/skeleton/constants";
import type { TabelaProps } from "./interface";
import { tabelaVariants } from "./tabela.variants";

// Formato padrão das listas do painel: cabeçalho, linhas fantasma, vazio e linha que abre o item.
// O rodapé é o `Pagination`, logo abaixo, na View.
const Tabela = <T,>({
  colunas,
  itens,
  idDoItem,
  isLoading,
  textoVazio,
  onAbrir,
  podeAbrir,
  nomeParaEditar,
}: TabelaProps<T>) => {
  const styles = tabelaVariants();
  const temLapis = onAbrir !== undefined && nomeParaEditar !== undefined;
  const totalDeColunas = colunas.length + (temLapis ? 1 : 0);

  // O controle fica dentro da linha clicável: sem isso, usá-lo também abriria o item.
  const naoAbrirLinha = (event: MouseEvent) => event.stopPropagation();

  const renderLinhas = () => {
    if (isLoading) {
      return Array.from({ length: LINHAS_CARREGANDO }, (_, indice) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: placeholders fixos, sem identidade
        <tr key={indice}>
          {colunas.map(({ titulo }) => (
            <td key={titulo} className={styles.cell()}>
              <Skeleton className="h-4 w-24" />
            </td>
          ))}
          {temLapis ? <td className={styles.cell()} /> : null}
        </tr>
      ));
    }

    if (itens.length === 0) {
      return (
        <tr>
          <td colSpan={totalDeColunas} className={styles.empty()}>
            {textoVazio}
          </td>
        </tr>
      );
    }

    return itens.map((item) => {
      const id = idDoItem(item);
      const abrir = onAbrir && (podeAbrir?.(item) ?? true) ? () => onAbrir(id) : undefined;

      return (
        // Clique na linha é atalho do mouse; no teclado, o nome é um botão que faz o mesmo.
        <tr key={id} className={styles.row({ clicavel: abrir !== undefined })} onClick={abrir}>
          {colunas.map(({ titulo, renderizar, tom, isInterativa }, indice) => (
            // biome-ignore lint/a11y/useKeyWithClickEvents: só barra o clique do mouse; no teclado a linha não abre.
            <td key={titulo} className={styles.cell({ tom })} onClick={isInterativa ? naoAbrirLinha : undefined}>
              {indice > 0 ? (
                renderizar(item)
              ) : abrir ? (
                <button
                  type="button"
                  className={styles.openButton()}
                  onClick={(event) => {
                    naoAbrirLinha(event);
                    abrir();
                  }}
                >
                  {renderizar(item)}
                </button>
              ) : (
                <span className={styles.name()}>{renderizar(item)}</span>
              )}
            </td>
          ))}
          {temLapis ? (
            <td className={styles.cell({ class: styles.actionCell() })}>
              {abrir ? (
                <button
                  type="button"
                  className={styles.editButton()}
                  aria-label={`Editar ${nomeParaEditar(item)}`}
                  onClick={(event) => {
                    naoAbrirLinha(event);
                    abrir();
                  }}
                >
                  <Pencil size={16} aria-hidden />
                </button>
              ) : null}
            </td>
          ) : null}
        </tr>
      );
    });
  };

  return (
    <div className={styles.root()}>
      <table className={styles.table()}>
        <thead>
          <tr>
            {colunas.map(({ titulo }) => (
              <th key={titulo} scope="col" className={styles.headCell()}>
                {titulo}
              </th>
            ))}
            {temLapis ? (
              <th scope="col" className={styles.headCell()}>
                <span className="sr-only">Editar</span>
              </th>
            ) : null}
          </tr>
        </thead>
        <tbody>{renderLinhas()}</tbody>
      </table>
    </div>
  );
};

/**
 * EXPORTS
 */
export { Tabela };
