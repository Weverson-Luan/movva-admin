/**
 * IMPORTS
 */
import type { SituacaoManutencao } from "@/shared/interfaces/http/manutencoes/manutencao";

/** Onde a próxima página começa: o instante e o id do último evento da página anterior. */
type CursorLinhaDoTempoResponse = {
  antesDe: string;
  antesDoEvento: string;
};

/**
 * Query de GET /painel/linha-do-tempo. O cursor (`antesDe` + `antesDoEvento`) vai junto, como
 * veio no `proximoCursor`; sem `empresaId`, o backend traz todas as empresas.
 */
type LinhaDoTempoRequest = Partial<CursorLinhaDoTempoResponse> & {
  empresaId?: string;
  limite?: number;
};

/** Quem fez a ação: o motorista (ou, na manutenção, o usuário que lançou). */
type RegistradoPorResponse = {
  usuarioId: string;
  nome: string;
  foto: string | null;
};

type ViagemDoEventoResponse = {
  viagemId: string;
  codigoManifesto: string | null;
  origem: string | null;
  destino: string | null;
  placa: string;
};

type EventoBaseResponse = {
  /** `<acao>:<id do registro>`, único na linha do tempo. */
  id: string;
  /** Instante ISO do fato, no relógio do aparelho. */
  ocorridoEm: string;
  registradoPor: RegistradoPorResponse;
  /** Foto do registro (comprovante, foto da atividade, 1ª da manutenção); null = sem foto. */
  foto: string | null;
};

type CategoriaAtividade = "descanso" | "trabalho" | "outros";

/** Um acontecimento da operação; os campos além dos comuns dependem da `acao`. */
type EventoLinhaDoTempoResponse = EventoBaseResponse &
  (
    | {
        acao: "iniciouAtividade";
        tipoAtividade: string;
        categoria: CategoriaAtividade;
        emAndamento: boolean;
        /** Instante ISO do fim, no relógio do aparelho; null = em andamento. O início é o `ocorridoEm`. */
        fimEm: string | null;
      }
    | {
        acao: "registrouAbastecimento";
        litros: number;
        valorTotal: number;
        combustivel: string;
        posto: string | null;
        placa: string;
      }
    | {
        acao: "assinouJornada";
        jornadaId: string;
        /** AAAA-MM-DD */
        dataReferencia: string;
        /** false = o motorista contestou a jornada. */
        concorda: boolean;
        observacao: string | null;
      }
    | {
        acao: "lancouManutencao";
        manutencaoId: string;
        tipoManutencao: string;
        situacao: SituacaoManutencao;
        descricao: string | null;
        placa: string;
      }
    | { acao: "iniciouViagem"; viagem: ViagemDoEventoResponse }
    | { acao: "encerrouViagem"; viagem: ViagemDoEventoResponse }
    | { acao: "registrouEntrega"; viagem: ViagemDoEventoResponse; cliente: string; ordem: number }
  );

type AcaoLinhaDoTempo = EventoLinhaDoTempoResponse["acao"];

/** Resposta de GET /painel/linha-do-tempo: do mais recente ao mais antigo. */
type LinhaDoTempoResponse = {
  eventos: EventoLinhaDoTempoResponse[];
  /** Mande na query da próxima página; null = não há mais eventos. */
  proximoCursor: CursorLinhaDoTempoResponse | null;
};

/**
 * EXPORTS
 */
export type {
  AcaoLinhaDoTempo,
  CategoriaAtividade,
  CursorLinhaDoTempoResponse,
  EventoLinhaDoTempoResponse,
  LinhaDoTempoRequest,
  LinhaDoTempoResponse,
  RegistradoPorResponse,
  SituacaoManutencao,
  ViagemDoEventoResponse,
};
