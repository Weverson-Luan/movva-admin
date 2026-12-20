/**
 * IMPORTS
 */
import type { EntrarPainelRequest, EntrarPainelResponse } from "@/shared/interfaces/http/auth/entrar-painel";
import type { TokenRenovacaoRequest } from "@/shared/interfaces/http/auth/sessao";

interface IAuthRepository {
  /** Login do painel: só admin e gestor (outro perfil responde 403). */
  entrarPainel(dados: EntrarPainelRequest): Promise<EntrarPainelResponse>;
  /** Revoga o token de renovação da sessão atual. */
  sair(dados: TokenRenovacaoRequest): Promise<void>;
}

/**
 * EXPORTS
 */
export type { IAuthRepository };
