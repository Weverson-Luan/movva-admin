/**
 * IMPORTS
 */
import type {
  CelulaHistorico,
  TabelaHistorico,
} from "@/modules/motoristas/presentation/view-model/use-historico-motorista-view-model";

type HistoricoTabelaProps = TabelaHistorico;

type HistoricoCelulaProps = {
  celula: CelulaHistorico;
};

/**
 * EXPORTS
 */
export type { HistoricoCelulaProps, HistoricoTabelaProps };
