/**
 * IMPORTS
 */
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";
import { Select } from "@/shared/components/ui/select";
import { paginasVisiveis } from "@/shared/utils/paginacao";
import type { PaginationProps } from "./interface";
import { paginationVariants } from "./pagination.variants";
import { PaginationButton } from "./pagination-button";

const numero = new Intl.NumberFormat("pt-BR");

const Pagination = ({
  pagina,
  totalPaginas,
  total,
  limite,
  opcoesDeLimite,
  nomeDosItens,
  isTrocandoPagina,
  onIrParaPagina,
  onTrocarLimite,
}: PaginationProps) => {
  const styles = paginationVariants();
  const primeiroItem = total === 0 ? 0 : Math.min((pagina - 1) * limite + 1, total);
  const ultimoItem = Math.min(pagina * limite, total);
  const isPrimeira = pagina <= 1 || isTrocandoPagina;
  const isUltima = pagina >= totalPaginas || isTrocandoPagina;

  return (
    <nav aria-label={`Paginação de ${nomeDosItens}`} className={styles.root()}>
      <div className={styles.summary()}>
        <span>
          Mostrando <span className={styles.summaryStrong()}>{numero.format(primeiroItem)}</span>–
          <span className={styles.summaryStrong()}>{numero.format(ultimoItem)}</span> de{" "}
          <span className={styles.summaryStrong()}>{numero.format(total)}</span> {nomeDosItens}
        </span>
        <span className={styles.pageSize()}>
          Por página
          <Select
            label="Itens por página"
            hideLabel
            size="sm"
            className={styles.pageSizeSelect()}
            options={opcoesDeLimite.map((opcao) => ({ value: String(opcao), label: String(opcao) }))}
            value={String(limite)}
            onChange={(event) => onTrocarLimite(Number(event.target.value))}
          />
        </span>
      </div>

      {totalPaginas > 1 ? (
        <div className={styles.nav()}>
          <PaginationButton label="Primeira página" disabled={isPrimeira} onClick={() => onIrParaPagina(1)}>
            <ChevronsLeft size={16} aria-hidden />
          </PaginationButton>
          <PaginationButton label="Página anterior" disabled={isPrimeira} onClick={() => onIrParaPagina(pagina - 1)}>
            <ChevronLeft size={16} aria-hidden />
          </PaginationButton>
          {paginasVisiveis(pagina, totalPaginas).map((item) =>
            typeof item === "number" ? (
              <PaginationButton
                key={item}
                label={`Página ${item}`}
                isActive={item === pagina}
                disabled={isTrocandoPagina}
                onClick={() => onIrParaPagina(item)}
              >
                {item}
              </PaginationButton>
            ) : (
              <span key={item} className={styles.ellipsis()} aria-hidden>
                …
              </span>
            ),
          )}
          <PaginationButton label="Próxima página" disabled={isUltima} onClick={() => onIrParaPagina(pagina + 1)}>
            <ChevronRight size={16} aria-hidden />
          </PaginationButton>
          <PaginationButton label="Última página" disabled={isUltima} onClick={() => onIrParaPagina(totalPaginas)}>
            <ChevronsRight size={16} aria-hidden />
          </PaginationButton>
        </div>
      ) : null}
    </nav>
  );
};

/**
 * EXPORTS
 */
export { Pagination };
