/**
 * IMPORTS
 */

/** Grupo do tipo de manutenção (contrato `CategoriaTipoManutencao`). */
type CategoriaTipoManutencao = "preventiva" | "corretiva" | "preditiva";

/** Tipo de manutenção numa empresa (contrato `TipoManutencaoDaEmpresa`); só os campos que o painel usa. */
type TipoManutencaoDaEmpresaResponse = {
  id: string;
  /** null = global (vale para todas as empresas); preenchido = criado pela empresa no painel. */
  empresaId: string | null;
  nome: string;
  categoria: CategoriaTipoManutencao;
  descricao: string | null;
  /** Ativo no sistema; inativo, o gestor não consegue ligar. */
  ativo: boolean;
  /** O motorista da empresa pode escolher: ativo no sistema e não desligado pelo gestor. */
  ativoNaEmpresa: boolean;
};

/** Query de GET /tipos-manutencao/empresa: o admin (sem empresa) informa qual; o gestor omite. */
type ListarTiposManutencaoDaEmpresaRequest = {
  empresaId?: string;
};

/** Corpo de PATCH /tipos-manutencao/:id/empresa. */
type DefinirTipoManutencaoDaEmpresaRequest = {
  ativo: boolean;
  empresaId?: string;
};

/** Corpo de POST /tipos-manutencao (contrato `CriarTipoManutencaoEntrada`). */
type CriarTipoManutencaoRequest = {
  nome: string;
  categoria: CategoriaTipoManutencao;
  descricao: string | null;
  /** Só o admin (sem empresa na sessão) informa; o gestor usa a própria. */
  empresaId?: string;
};

/**
 * EXPORTS
 */
export type {
  CategoriaTipoManutencao,
  CriarTipoManutencaoRequest,
  DefinirTipoManutencaoDaEmpresaRequest,
  ListarTiposManutencaoDaEmpresaRequest,
  TipoManutencaoDaEmpresaResponse,
};
