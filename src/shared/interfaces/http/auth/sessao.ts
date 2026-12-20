/**
 * IMPORTS
 */

/** Tokens do login e da renovação (contrato `Sessao`). */
type SessaoResponse = {
  tokenAcesso: string;
  tokenRenovacao: string;
  tipo: "Bearer";
  expiraEmSegundos: number;
};

/** Corpo de POST /autenticacao/atualizar e POST /autenticacao/sair. */
type TokenRenovacaoRequest = {
  tokenRenovacao: string;
};

/**
 * EXPORTS
 */
export type { SessaoResponse, TokenRenovacaoRequest };
