/**
 * IMPORTS
 */

/** Valor do indicador nos últimos 7 dias e nos 7 dias anteriores (para a variação). */
type IndicadorDashboardResponse = {
  valorAtual: number;
  valorSemanaAnterior: number;
};

/**
 * Viagens que começaram num dia, por situação (cada viagem entra em uma só: cancelada > com
 * alerta > concluída / em andamento). `data` no formato AAAA-MM-DD.
 */
type VolumeViagensDiaResponse = {
  data: string;
  concluidas: number;
  emAndamento: number;
  comAlerta: number;
  canceladas: number;
};

/**
 * Query de GET /painel/resumo. `fuso` (±HH:MM) separa os dias do gráfico; sem `empresaId`,
 * o backend soma todas as empresas.
 */
type DashboardResumoRequest = {
  empresaId?: string;
  fuso: string;
};

/** Resposta de GET /painel/resumo. */
type DashboardResumoResponse = {
  viagensRealizadas: IndicadorDashboardResponse;
  motoristasEmJornada: IndicadorDashboardResponse;
  alertasConformidade: IndicadorDashboardResponse;
  kmRodados: IndicadorDashboardResponse;
  volumeViagens: VolumeViagensDiaResponse[];
};

/**
 * EXPORTS
 */
export type { DashboardResumoRequest, DashboardResumoResponse, IndicadorDashboardResponse, VolumeViagensDiaResponse };
