/**
 * IMPORTS
 */
import type {
  AtualizarFotoMotoristaRequest,
  CadastrarMotoristaRequest,
  EditarCadastroMotoristaRequest,
  ListarMotoristasRequest,
  MotoristaDetalhesResponse,
  MotoristaResponse,
  MotoristasPaginadosResponse,
} from "@/shared/interfaces/http/motoristas/motorista";

interface IMotoristasRepository {
  /** Uma página de motoristas, em ordem de nome. */
  listar(params: ListarMotoristasRequest): Promise<MotoristasPaginadosResponse>;
  /** Cria o login (perfil motorista) e o motorista de uma vez. */
  cadastrar(dados: CadastrarMotoristaRequest): Promise<MotoristaResponse>;
  /** Detalhe completo para a tela do motorista. */
  buscarDetalhes(motoristaId: string): Promise<MotoristaDetalhesResponse>;
  /** Coloca ou troca a foto de perfil do motorista; devolve o detalhe atualizado. */
  atualizarFoto(dados: AtualizarFotoMotoristaRequest): Promise<MotoristaDetalhesResponse>;
  /** Edita nome, contato, vínculo e CNH de uma vez; devolve o detalhe atualizado. */
  editarCadastro(dados: EditarCadastroMotoristaRequest): Promise<MotoristaDetalhesResponse>;
}

/**
 * EXPORTS
 */
export type { IMotoristasRepository };
