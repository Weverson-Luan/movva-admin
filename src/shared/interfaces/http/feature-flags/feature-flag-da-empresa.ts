/**
 * IMPORTS
 */

/** Feature flag numa empresa (contrato `FeatureFlagDaEmpresa`); só os campos que o painel usa. */
type FeatureFlagDaEmpresaResponse = {
  id: string;
  /** Identificador que o app conhece (ex.: "odometro"). */
  chave: string;
  /** Nome exibido no painel; null = mostrar a chave. */
  nome: string | null;
  descricao: string | null;
  /** Empresa que criou a flag no painel (só ela a vê); null = funcionalidade do sistema. */
  empresaId: string | null;
  /** Valor na empresa; se ela nunca alterou, o padrão do sistema. */
  ativoNaEmpresa: boolean;
};

/** Query de GET /feature-flags/empresa: o admin (sem empresa) informa qual; o gestor omite. */
type ListarFeatureFlagsDaEmpresaRequest = {
  empresaId?: string;
};

/** Corpo de PATCH /feature-flags/:id/empresa. */
type DefinirFeatureFlagDaEmpresaRequest = {
  ativo: boolean;
  empresaId?: string;
};

/** Corpo de POST /feature-flags/empresa (contrato `CriarFeatureFlagDaEmpresaEntrada`). */
type CriarFeatureFlagDaEmpresaRequest = {
  chave: string;
  nome: string;
  descricao: string | null;
  /** Usuários dos motoristas que já recebem a flag ligada. */
  usuarioIds: string[];
  /** Só o admin (sem empresa na sessão) informa; o gestor usa a própria. */
  empresaId?: string;
};

/** Corpo de PATCH /feature-flags/empresa/:id (contrato `EditarFeatureFlagDaEmpresaEntrada`). */
type EditarFeatureFlagDaEmpresaRequest = {
  nome: string;
  descricao: string | null;
  /** Só o admin (sem empresa na sessão) informa; o gestor usa a própria. */
  empresaId?: string;
};

/**
 * EXPORTS
 */
export type {
  CriarFeatureFlagDaEmpresaRequest,
  DefinirFeatureFlagDaEmpresaRequest,
  EditarFeatureFlagDaEmpresaRequest,
  FeatureFlagDaEmpresaResponse,
  ListarFeatureFlagsDaEmpresaRequest,
};
