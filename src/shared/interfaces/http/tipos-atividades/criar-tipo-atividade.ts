/**
 * IMPORTS
 */
import type { CategoriaTipoAtividade } from "@/shared/interfaces/http/atividades/atividade";

/** Corpo de POST /tipos-atividades (contrato `CriarTipoAtividadeEntrada`): só o que o painel envia. */
type CriarTipoAtividadeRequest = {
  slug: string;
  nome: string;
  descricao?: string | null;
  categoria: CategoriaTipoAtividade;
  contaComoDirecao: boolean;
  ordem?: number | null;
};

/** Tipo de atividade criado (contrato `TipoAtividade`); só os campos que o painel usa. */
type TipoAtividadeCriadoResponse = {
  id: string;
  slug: string;
  nome: string;
  categoria: CategoriaTipoAtividade;
};

/**
 * EXPORTS
 */
export type { CriarTipoAtividadeRequest, TipoAtividadeCriadoResponse };
