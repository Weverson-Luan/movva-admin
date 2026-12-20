/**
 * IMPORTS
 */
import type { SessaoResponse } from "./sessao";

/** Perfis de acesso do backend (enum `PerfilSlug`). */
type PerfilSlug = "admin" | "gestor" | "motorista";

/** Corpo de POST /autenticacao/entrar-painel. */
type EntrarPainelRequest = {
  usuario: string;
  senha: string;
};

/** Usuário logado (contrato `UsuarioLogado`): só os campos que o painel usa. */
type UsuarioLogadoResponse = {
  id: string;
  nome: string;
  usuario: string;
  email: string | null;
  foto: string | null;
  perfil: { id: string; slug: PerfilSlug; nome: string };
  empresa: { id: string; razaoSocial: string; nomeFantasia: string | null } | null;
};

/** Resposta de POST /autenticacao/entrar-painel (dentro de `data`). */
type EntrarPainelResponse = SessaoResponse & {
  usuario: UsuarioLogadoResponse;
};

/**
 * EXPORTS
 */
export type { EntrarPainelRequest, EntrarPainelResponse, PerfilSlug, UsuarioLogadoResponse };
