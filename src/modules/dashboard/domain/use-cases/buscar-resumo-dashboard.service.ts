/**
 * IMPORTS
 */
import type { IDashboardRepository } from "@/modules/dashboard/domain/repositories/dashboard-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { DashboardResumoResponse } from "@/shared/interfaces/http/dashboard/dashboard-resumo";

/** Fuso de um instante no formato ±HH:MM (ex.: -03:00), o que a API espera. */
const formatarFuso = (instante: Date): string => {
  // getTimezoneOffset é o inverso: Brasília devolve +180.
  const minutos = -instante.getTimezoneOffset();
  const sinal = minutos < 0 ? "-" : "+";
  const absoluto = Math.abs(minutos);
  const horas = String(Math.floor(absoluto / 60)).padStart(2, "0");
  return `${sinal}${horas}:${String(absoluto % 60).padStart(2, "0")}`;
};

class BuscarResumoDashboardService {
  constructor(private readonly dashboardRepository: IDashboardRepository) {}

  /** Resumo de todas as empresas, ou só de `empresaId`; os dias do gráfico no fuso do navegador. */
  async execute(empresaId?: string, agora = new Date()): Promise<DashboardResumoResponse> {
    try {
      const resumo = await this.dashboardRepository.buscarResumo({ empresaId, fuso: formatarFuso(agora) });

      // O gráfico depende da ordem cronológica; não confiamos na ordem da API.
      return {
        ...resumo,
        volumeViagens: [...resumo.volumeViagens].sort((a, b) => a.data.localeCompare(b.data)),
      };
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export { BuscarResumoDashboardService };
