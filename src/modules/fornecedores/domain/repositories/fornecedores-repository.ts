/**
 * IMPORTS
 */
import type { PaginaResponse } from "@/shared/interfaces/http/api-response";
import type {
  CriarFornecedorRequest,
  EditarFornecedorRequest,
  FornecedorResponse,
  ListarFornecedoresDaEmpresaRequest,
} from "@/shared/interfaces/http/fornecedores/fornecedor";

interface IFornecedoresRepository {
  /** Uma página dos fornecedores da empresa, ativos e inativos. */
  listarDaEmpresa(params: ListarFornecedoresDaEmpresaRequest): Promise<PaginaResponse<FornecedorResponse>>;
  buscarPorId(fornecedorId: string): Promise<FornecedorResponse>;
  criar(dados: CriarFornecedorRequest): Promise<FornecedorResponse>;
  /** Altera o fornecedor (inclusive `ativo` e o endereço vinculado). */
  editar(fornecedorId: string, dados: EditarFornecedorRequest): Promise<FornecedorResponse>;
}

/**
 * EXPORTS
 */
export type { IFornecedoresRepository };
