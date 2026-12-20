/**
 * IMPORTS
 */
import type { PaginacaoRequest, PaginaResponse } from "@/shared/interfaces/http/api-response";

/** Jornada do dia com os indicadores (contrato `JornadaIndicadores`); só os campos que o painel usa. */
type JornadaIndicadoresResponse = {
  id: string;
  /** AAAA-MM-DD */
  dataReferencia: string;
  inicioEm: string | null;
  fimEm: string | null;
  segundosTrabalhados: number | null;
};

/** Assinatura de um dia, com a resposta do motorista (contrato `AssinaturaJornadaDoMotorista`). */
type AssinaturaJornadaDoMotoristaResponse = {
  id: string;
  /** Dia assinado (AAAA-MM-DD). */
  dataReferencia: string;
  assinadoEm: string;
  /** PDF "Resumo da jornada" que foi assinado. */
  documentoUrl: string;
  jornada: JornadaIndicadoresResponse;
  /** false = o motorista contestou a jornada. */
  concorda: boolean;
  /** Motivo da contestação. */
  observacao: string | null;
};

/** Resposta de GET /jornadas/assinaturas (contrato `AssinaturasJornadaPaginadas`). */
type AssinaturasJornadaResponse = PaginaResponse<AssinaturaJornadaDoMotoristaResponse>;

/** Query de GET /jornadas/assinaturas: da mais recente para a mais antiga; a reaberta não vem. */
type ListarAssinaturasRequest = PaginacaoRequest & {
  motoristaId: string;
};

/**
 * EXPORTS
 */
export type {
  AssinaturaJornadaDoMotoristaResponse,
  AssinaturasJornadaResponse,
  JornadaIndicadoresResponse,
  ListarAssinaturasRequest,
};
