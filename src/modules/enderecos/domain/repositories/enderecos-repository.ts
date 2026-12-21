/**
 * IMPORTS
 */
import type {
  CriarEnderecoRequest,
  EditarEnderecoRequest,
  EnderecoResponse,
} from "@/shared/interfaces/http/enderecos/endereco";

interface IEnderecosRepository {
  criar(dados: CriarEnderecoRequest): Promise<EnderecoResponse>;
  editar(enderecoId: string, dados: EditarEnderecoRequest): Promise<EnderecoResponse>;
}

/**
 * EXPORTS
 */
export type { IEnderecosRepository };
