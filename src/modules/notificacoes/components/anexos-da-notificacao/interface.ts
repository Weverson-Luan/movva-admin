/**
 * IMPORTS
 */
import type { AnexoEnviadoItem } from "@/modules/notificacoes/presentation/view-model/use-detalhe-notificacao-view-model";

type AnexosDaNotificacaoProps = {
  anexos: AnexoEnviadoItem[];
};

type AnexoItemProps = {
  anexo: AnexoEnviadoItem;
};

type VisualizacaoDoAnexoProps = {
  anexo: AnexoEnviadoItem;
  /** O navegador não conseguiu mostrar o arquivo. */
  isFalha: boolean;
  onFalha: () => void;
  /** Clique na foto: abre no modal. */
  onAmpliar: () => void;
};

/**
 * EXPORTS
 */
export type { AnexoItemProps, AnexosDaNotificacaoProps, VisualizacaoDoAnexoProps };
