/**
 * IMPORTS
 */

/** Situação da senha do suporte da empresa (contrato `SenhaSuporte`). */
type SenhaSuporteResponse = {
  definida: boolean;
  /** Senha atual; null = não definida, ou é preciso salvá-la de novo para exibir. */
  senha: string | null;
  /** Última troca (ISO); null = ainda não definida. */
  atualizadoEm: string | null;
};

/** Corpo de PUT /feature-flags/empresa/senha-suporte (contrato `DefinirSenhaSuporteEntrada`). */
type DefinirSenhaSuporteRequest = {
  senha: string;
  /** Só o admin (sem empresa na sessão) informa; o gestor usa a própria. */
  empresaId?: string;
};

/**
 * EXPORTS
 */
export type { DefinirSenhaSuporteRequest, SenhaSuporteResponse };
