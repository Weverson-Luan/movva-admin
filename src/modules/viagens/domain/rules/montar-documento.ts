/**
 * IMPORTS
 */
import type { AnexarDocumentoViagemRequest, TipoDocumentoViagem } from "@/shared/interfaces/http/viagens/viagem";

/** O que o formulário de documento entrega (campo vazio = sem valor). */
type DocumentoEntrada = {
  tipo: TipoDocumentoViagem;
  numero: string;
  /** Aceita espaços: vai só com os dígitos. */
  chave: string;
  descricao: string;
  arquivo: File | null;
};

const textoOuNull = (valor: string) => (valor.trim() === "" ? null : valor.trim());

/** Formulário → envio. O MDF-e é sempre da viagem toda; só "outro" fica sem chave. */
const montarDocumento = (
  viagemId: string,
  paradaId: string | null,
  { tipo, numero, chave, descricao, arquivo }: DocumentoEntrada,
): AnexarDocumentoViagemRequest => ({
  viagemId,
  documento: {
    tipo,
    paradaId: tipo === "mdfe" ? null : paradaId,
    numero: textoOuNull(numero),
    chave: tipo === "outro" ? null : textoOuNull(chave.replace(/\D/g, "")),
    descricao: textoOuNull(descricao),
  },
  arquivo,
});

/**
 * EXPORTS
 */
export type { DocumentoEntrada };
export { montarDocumento };
