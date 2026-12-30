/**
 * IMPORTS
 */
import type { TipoDocumentoViagem } from "@/shared/interfaces/http/viagens/viagem";

const TAMANHO_DA_CHAVE = 44;

/** Modelo do documento fiscal, nas posições 21 e 22 da chave. */
const MODELO_POR_TIPO: Record<Exclude<TipoDocumentoViagem, "outro">, string> = { nfe: "55", cte: "57", mdfe: "58" };

/** Dígito verificador (módulo 11, pesos de 2 a 9 da direita para a esquerda). */
const temDigitoValido = (chave: string): boolean => {
  const soma = [...chave.slice(0, TAMANHO_DA_CHAVE - 1)]
    .reverse()
    .reduce((total, digito, posicao) => total + Number(digito) * ((posicao % 8) + 2), 0);
  const resto = soma % 11;
  return chave.endsWith(String(resto < 2 ? 0 : 11 - resto));
};

/**
 * Por que a chave não serve para este tipo de documento; null = serve. Mesmas regras do backend:
 * conferir aqui evita criar a viagem e só depois descobrir que o documento foi recusado.
 */
const motivoDaChaveInvalida = (chave: string, tipo: Exclude<TipoDocumentoViagem, "outro">): string | null => {
  if (chave.length !== TAMANHO_DA_CHAVE) return "A chave de acesso tem 44 dígitos.";
  if (!temDigitoValido(chave)) return "Chave inválida: confira os números digitados.";
  if (chave.slice(20, 22) !== MODELO_POR_TIPO[tipo]) return "Esta chave é de outro tipo de documento.";
  return null;
};

/**
 * EXPORTS
 */
export { motivoDaChaveInvalida };
