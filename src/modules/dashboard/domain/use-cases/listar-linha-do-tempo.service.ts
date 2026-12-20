/**
 * IMPORTS
 */
import type { IDashboardRepository } from "@/modules/dashboard/domain/repositories/dashboard-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type {
  CursorLinhaDoTempoResponse,
  EventoLinhaDoTempoResponse,
  LinhaDoTempoResponse,
} from "@/shared/interfaces/http/dashboard/linha-do-tempo";

/** Eventos por página: o bastante para encher o card sem pesar a consulta. */
const EVENTOS_POR_PAGINA = 20;

/** Comparação pelo código dos caracteres, a mesma ordem do backend (não a da língua). */
const compararTexto = (texto: string, outro: string) => {
  if (texto === outro) return 0;
  return texto < outro ? -1 : 1;
};

/** Do mais recente ao mais antigo; no mesmo instante, o id maior primeiro (igual ao backend). */
const compararDoMaisRecente = (evento: EventoLinhaDoTempoResponse, outro: EventoLinhaDoTempoResponse) =>
  compararTexto(outro.ocorridoEm, evento.ocorridoEm) || compararTexto(outro.id, evento.id);

class ListarLinhaDoTempoService {
  constructor(private readonly dashboardRepository: IDashboardRepository) {}

  /** Uma página da linha do tempo da empresa (ou de todas, sem `empresaId`), a partir do cursor. */
  async execute(empresaId?: string, cursor?: CursorLinhaDoTempoResponse): Promise<LinhaDoTempoResponse> {
    try {
      const pagina = await this.dashboardRepository.listarLinhaDoTempo({
        empresaId,
        ...cursor,
        limite: EVENTOS_POR_PAGINA,
      });

      // A lista depende da ordem cronológica; não confiamos na ordem da API.
      return {
        ...pagina,
        eventos: [...pagina.eventos].sort(compararDoMaisRecente),
      };
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export { ListarLinhaDoTempoService };
