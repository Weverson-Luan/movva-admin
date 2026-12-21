/**
 * IMPORTS
 */
import type { PaginacaoRequest } from "@/shared/interfaces/http/api-response";
import type { EnderecoResponse } from "@/shared/interfaces/http/enderecos/endereco";

/** Ramo do fornecedor (contrato `TipoFornecedor`). */
type TipoFornecedor = "oficina" | "autopecas" | "borracharia" | "concessionaria";

/** Fornecedor como a API devolve (contrato `Fornecedor`); só os campos que o painel usa. */
type FornecedorResponse = {
  id: string;
  empresaId: string;
  tipo: TipoFornecedor | null;
  razaoSocial: string | null;
  nomeFantasia: string | null;
  /** Somente os 14 dígitos. */
  cnpj: string | null;
  /** Somente os dígitos (DDD + número). */
  telefone: string | null;
  email: string | null;
  ativo: boolean;
  enderecoId: string | null;
  endereco: EnderecoResponse | null;
};

/** Query de GET /fornecedores/empresa (contrato `ListarFornecedoresDaEmpresaQuery`). */
type ListarFornecedoresDaEmpresaRequest = PaginacaoRequest & {
  /** Só o admin (sem empresa na sessão) informa; o gestor omite. */
  empresaId?: string;
  ativo?: boolean;
  /** Parte do nome fantasia, da razão social ou do CNPJ. */
  busca?: string;
};

/** Corpo de POST /fornecedores (contrato `CriarFornecedorEntrada`): cnpj e telefone sem máscara. */
type CriarFornecedorRequest = {
  tipo: TipoFornecedor | null;
  nomeFantasia: string | null;
  razaoSocial: string | null;
  cnpj: string | null;
  telefone: string | null;
  email: string | null;
  enderecoId: string | null;
  /** Só o admin (sem empresa na sessão) informa; o gestor usa a própria. */
  empresaId?: string;
};

/** Corpo de PATCH /fornecedores/:id (contrato `EditarFornecedorEntrada`): só o que for enviado muda. */
type EditarFornecedorRequest = Partial<Omit<CriarFornecedorRequest, "empresaId">> & {
  ativo?: boolean;
};

/**
 * EXPORTS
 */
export type {
  CriarFornecedorRequest,
  EditarFornecedorRequest,
  FornecedorResponse,
  ListarFornecedoresDaEmpresaRequest,
  TipoFornecedor,
};
