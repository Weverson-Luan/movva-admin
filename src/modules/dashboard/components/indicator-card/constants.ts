/**
 * IMPORTS
 */
import { Gauge, type LucideIcon, Route, TriangleAlert, Users } from "lucide-react";
import type { MetricaIndicador } from "@/modules/dashboard/presentation/view-model/use-dashboard-view-model";

const ICONE_POR_METRICA: Record<MetricaIndicador, LucideIcon> = {
  viagensRealizadas: Route,
  motoristasEmJornada: Users,
  alertasConformidade: TriangleAlert,
  kmRodados: Gauge,
};

/**
 * EXPORTS
 */
export { ICONE_POR_METRICA };
