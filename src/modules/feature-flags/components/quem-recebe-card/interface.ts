/**
 * IMPORTS
 */
import type { SeletorDeMotoristasProps } from "@/modules/feature-flags/components/seletor-de-motoristas/interface";
import type { PaginacaoDaLista } from "@/shared/presentation/hooks/use-paginacao-da-lista";

type QuemRecebeCardProps = SeletorDeMotoristasProps & {
  /** Quantos motoristas recebem. */
  resumo: string;
  busca: string;
  onBuscar: (busca: string) => void;
  paginacao: PaginacaoDaLista;
};

/**
 * EXPORTS
 */
export type { QuemRecebeCardProps };
