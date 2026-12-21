/**
 * IMPORTS
 */
import type { PaginacaoRequest } from "@/shared/interfaces/http/api-response";
import type { EnderecoResponse } from "@/shared/interfaces/http/enderecos/endereco";

/** Posto como a API devolve (contrato `Posto`); só os campos que o painel usa. */
type PostoResponse = {
  id: string;
  nomeFantasia: string;
  razaoSocial: string | null;
  /** Somente os 14 dígitos. */
  cnpj: string | null;
  rede: string | null;
  bandeira: string | null;
  /** Somente os dígitos (DDD + número). */
  telefone: string | null;
  email: string | null;
  conveniado: boolean;
  ativo: boolean;
  enderecoId: string | null;
  endereco: EnderecoResponse | null;
};

/** Query de GET /postos (contrato `ListarPostosQuery`). */
type ListarPostosRequest = PaginacaoRequest & {
  ativo?: boolean;
};

/** Corpo de POST /postos (contrato `CriarPostoEntrada`): cnpj e telefone sem máscara. */
type CriarPostoRequest = {
  nomeFantasia: string;
  razaoSocial: string | null;
  cnpj: string | null;
  rede: string | null;
  bandeira: string | null;
  telefone: string | null;
  email: string | null;
  conveniado: boolean;
  enderecoId: string | null;
};

/** Corpo de PATCH /postos/:id (contrato `EditarPostoEntrada`): só o que for enviado muda. */
type EditarPostoRequest = Partial<CriarPostoRequest> & {
  ativo?: boolean;
};

/**
 * EXPORTS
 */
export type { CriarPostoRequest, EditarPostoRequest, ListarPostosRequest, PostoResponse };
