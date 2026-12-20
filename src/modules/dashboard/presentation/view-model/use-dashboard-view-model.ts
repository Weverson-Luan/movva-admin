/**
 * IMPORTS
 */
import { useMemo } from "react";
import { useDashboardResumo } from "@/modules/dashboard/presentation/hooks/use-dashboard-resumo";
import {
  type LinhaDoTempoViewModel,
  useLinhaDoTempoViewModel,
} from "@/modules/dashboard/presentation/view-model/use-linha-do-tempo-view-model";
import { useBrand } from "@/shared/brand/use-brand";
import type { IndicadorDashboardResponse } from "@/shared/interfaces/http/dashboard/dashboard-resumo";

type MetricaIndicador = "viagensRealizadas" | "motoristasEmJornada" | "alertasConformidade" | "kmRodados";

/** Se a variação é boa ou ruim para a operação (alerta subindo é piora). */
type TendenciaIndicador = "melhora" | "piora" | "estavel";

type IndicadorItem = {
  metrica: MetricaIndicador;
  titulo: string;
  valor: string;
  variacao: string;
  tendencia: TendenciaIndicador;
};

type VolumeViagensPonto = {
  dia: string;
  concluidas: number;
  emAndamento: number;
  comAlerta: number;
  canceladas: number;
};

type DashboardViewModel = {
  titulo: string;
  subtitulo: string;
  isLoading: boolean;
  indicadores: IndicadorItem[];
  volumeViagens: VolumeViagensPonto[];
  linhaDoTempo: LinhaDoTempoViewModel;
};

const numero = new Intl.NumberFormat("pt-BR");
const diaCurto = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short", timeZone: "UTC" });

// Título e regra de cada card. `menorEhMelhor`: queda do valor é boa notícia.
const INDICADORES: { metrica: MetricaIndicador; titulo: string; unidade?: string; menorEhMelhor?: boolean }[] = [
  { metrica: "viagensRealizadas", titulo: "Viagens realizadas" },
  { metrica: "motoristasEmJornada", titulo: "Motoristas em jornada" },
  { metrica: "alertasConformidade", titulo: "Alertas de conformidade", menorEhMelhor: true },
  { metrica: "kmRodados", titulo: "Km rodados", unidade: "km" },
];

const calcularVariacao = ({ valorAtual, valorSemanaAnterior }: IndicadorDashboardResponse) => {
  if (valorSemanaAnterior === 0) return 0;
  return Math.round(((valorAtual - valorSemanaAnterior) / valorSemanaAnterior) * 100);
};

const definirTendencia = (variacao: number, menorEhMelhor = false): TendenciaIndicador => {
  if (variacao === 0) return "estavel";
  const subiu = variacao > 0;
  return subiu !== menorEhMelhor ? "melhora" : "piora";
};

// "2026-03-25" → "25 mar". O Intl em pt-BR devolve "25 de mar.": montamos pelas partes.
const formatarDia = (data: string) => {
  const partes = diaCurto.formatToParts(new Date(`${data}T00:00:00Z`));
  const dia = partes.find((parte) => parte.type === "day")?.value ?? "";
  const mes = partes.find((parte) => parte.type === "month")?.value.replace(".", "") ?? "";
  return `${dia} ${mes}`;
};

const useDashboardViewModel = (): DashboardViewModel => {
  const { displayName } = useBrand();
  const { data, isLoading } = useDashboardResumo();
  const linhaDoTempo = useLinhaDoTempoViewModel();

  const indicadores = useMemo<IndicadorItem[]>(() => {
    if (!data) return [];

    return INDICADORES.map(({ metrica, titulo, unidade, menorEhMelhor }) => {
      const indicador = data[metrica];
      const variacao = calcularVariacao(indicador);
      const valor = numero.format(indicador.valorAtual);

      return {
        metrica,
        titulo,
        valor: unidade ? `${valor} ${unidade}` : valor,
        variacao: `${variacao > 0 ? "+" : ""}${variacao}%`,
        tendencia: definirTendencia(variacao, menorEhMelhor),
      };
    });
  }, [data]);

  const volumeViagens = useMemo<VolumeViagensPonto[]>(
    () => (data?.volumeViagens ?? []).map(({ data: dia, ...status }) => ({ dia: formatarDia(dia), ...status })),
    [data],
  );

  return {
    titulo: "Dashboard",
    subtitulo: `${displayName} — Visão geral da operação`,
    isLoading,
    indicadores,
    volumeViagens,
    linhaDoTempo,
  };
};

/**
 * EXPORTS
 */
export type { DashboardViewModel, IndicadorItem, MetricaIndicador, TendenciaIndicador, VolumeViagensPonto };
export { useDashboardViewModel };
