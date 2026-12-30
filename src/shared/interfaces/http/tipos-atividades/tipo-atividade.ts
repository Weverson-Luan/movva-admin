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

/** Corpo de PATCH /tipos-atividades/:id (contrato `EditarTipoAtividadeEntrada`). O `slug` não muda. */
type EditarTipoAtividadeRequest = Omit<CriarTipoAtividadeRequest, "slug">;

/** Tipo de atividade completo (contrato `TipoAtividade`); só os campos que o painel usa. */
type TipoAtividadeDetalheResponse = {
  id: string;
  slug: string;
  nome: string;
  descricao: string | null;
  categoria: CategoriaTipoAtividade;
  contaComoDirecao: boolean;
  ordem: number | null;
};

/**
 * EXPORTS
 */
export type { CriarTipoAtividadeRequest, EditarTipoAtividadeRequest, TipoAtividadeDetalheResponse };
