/**
 * IMPORTS
 */
import type { AnexoEnviadoItem } from "@/modules/notificacoes/presentation/view-model/use-detalhe-notificacao-view-model";

type AnexosDaNotificacaoProps = {
  anexos: AnexoEnviadoItem[];
};

type VisualizacaoDoAnexoProps = {
  anexo: AnexoEnviadoItem;
};

/**
 * EXPORTS
 */
export type { AnexosDaNotificacaoProps, VisualizacaoDoAnexoProps };
