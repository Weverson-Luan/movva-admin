/**
 * IMPORTS
 */
import type { PerfilSlug } from "@/shared/interfaces/http/auth/entrar-painel";

/** Perfis que entram no painel. O backend aplica a mesma regra em /autenticacao/entrar-painel. */
const PERFIS_COM_ACESSO_AO_PAINEL: readonly PerfilSlug[] = ["admin", "gestor"];

const temAcessoAoPainel = (perfil: PerfilSlug | undefined): boolean =>
  !!perfil && PERFIS_COM_ACESSO_AO_PAINEL.includes(perfil);

/**
 * EXPORTS
 */
export { PERFIS_COM_ACESSO_AO_PAINEL, temAcessoAoPainel };
