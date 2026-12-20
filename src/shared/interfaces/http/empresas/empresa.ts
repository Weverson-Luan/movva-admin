/**
 * IMPORTS
 */

/** Empresa como a API devolve (contrato `Empresa`): só os campos que o painel usa. */
type EmpresaResponse = {
  id: string;
  razaoSocial: string;
  nomeFantasia: string | null;
  /** E-mail de contato: o domínio dele completa o e-mail dos motoristas. */
  email: string | null;
  ativo: boolean;
};

/** Query de GET /empresas (limite máximo do backend: 100). */
type ListarEmpresasRequest = {
  pagina: number;
  limite: number;
};

/** Resposta de GET /empresas (contrato `EmpresasPaginadas`). */
type EmpresasPaginadasResponse = {
  itens: EmpresaResponse[];
  total: number;
  pagina: number;
  limite: number;
  totalPaginas: number;
};

/**
 * EXPORTS
 */
export type { EmpresaResponse, EmpresasPaginadasResponse, ListarEmpresasRequest };
