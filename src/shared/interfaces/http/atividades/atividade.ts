/**
 * IMPORTS
 */
import type { PaginacaoRequest, PaginaResponse } from "@/shared/interfaces/http/api-response";

/** Categoria do tipo de atividade (enum `TipoAtividadeCategoria`). */
type CategoriaTipoAtividade = "descanso" | "trabalho" | "outros";

/** De onde veio o registro (enum `OrigemRegistro`). */
type OrigemRegistro = "app" | "web" | "ajuste_gestor";

/** Atividade como a API devolve (contrato `Atividade`); só os campos que o painel usa. */
type AtividadeResponse = {
  id: string;
  motoristaId: string;
  tipoAtividadeId: string;
  /** Instante ISO, no relógio do aparelho. */
  inicioEm: string;
  /** null = em andamento. */
  fimEm: string | null;
  /** Calculada ao encerrar. */
  duracaoSegundos: number | null;
  origem: OrigemRegistro;
  editada: boolean;
  /** Onde o motorista marcou o início; null = aparelho sem localização. */
  latitudeInicio: number | null;
  longitudeInicio: number | null;
  /** Onde a atividade foi encerrada; null = em andamento ou sem localização. */
  latitudeFim: number | null;
  longitudeFim: number | null;
};

/** Resposta de GET /atividades (contrato `AtividadesPaginadas`). */
type AtividadesPaginadasResponse = PaginaResponse<AtividadeResponse>;

/** Query de GET /atividades: da mais recente para a mais antiga. */
type ListarAtividadesRequest = PaginacaoRequest & {
  motoristaId: string;
};

/** Tipo de atividade do catálogo (contrato `TipoAtividade`); só os campos que o painel usa. */
type TipoAtividadeResponse = {
  id: string;
  nome: string;
  categoria: CategoriaTipoAtividade;
};

/**
 * EXPORTS
 */
export type {
  AtividadeResponse,
  AtividadesPaginadasResponse,
  CategoriaTipoAtividade,
  ListarAtividadesRequest,
  OrigemRegistro,
  TipoAtividadeResponse,
};
