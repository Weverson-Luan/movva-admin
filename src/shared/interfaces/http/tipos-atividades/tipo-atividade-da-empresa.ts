/**
 * IMPORTS
 */
import type { CategoriaTipoAtividade } from "@/shared/interfaces/http/atividades/atividade";

/**
 * Tipo de atividade de uma empresa (contrato `TipoAtividadeDaEmpresa`): só os campos que o painel
 * usa. `ativo` é o do sistema; `ativoNaEmpresa`, se o motorista da empresa ainda pode marcá-lo.
 */
type TipoAtividadeDaEmpresaResponse = {
  id: string;
  slug: string;
  nome: string;
  descricao: string | null;
  categoria: CategoriaTipoAtividade;
  ordem: number | null;
  ativo: boolean;
  ativoNaEmpresa: boolean;
};

/** Query de GET /tipos-atividades/empresa: o admin (sem empresa) informa qual; o gestor omite. */
type ListarTiposAtividadesDaEmpresaRequest = {
  empresaId?: string;
};

/** Corpo de PATCH /tipos-atividades/:id/empresa (contrato `DefinirTipoAtividadeDaEmpresaEntrada`). */
type DefinirTipoAtividadeDaEmpresaRequest = {
  ativo: boolean;
  empresaId?: string;
};

/**
 * EXPORTS
 */
export type {
  DefinirTipoAtividadeDaEmpresaRequest,
  ListarTiposAtividadesDaEmpresaRequest,
  TipoAtividadeDaEmpresaResponse,
};
