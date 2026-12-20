/**
 * IMPORTS
 */
import type {
  AtualizarFotoUsuarioLogadoRequest,
  AtualizarFotoUsuarioLogadoResponse,
} from "@/shared/interfaces/http/usuarios/atualizar-foto-usuario-logado";

interface IPerfilRepository {
  /** Troca a foto de perfil do usuário logado. */
  atualizarFoto(dados: AtualizarFotoUsuarioLogadoRequest): Promise<AtualizarFotoUsuarioLogadoResponse>;
}

/**
 * EXPORTS
 */
export type { IPerfilRepository };
