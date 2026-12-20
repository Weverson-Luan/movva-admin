/**
 * IMPORTS
 */
import type { IPerfilRepository } from "@/modules/perfil/domain/repositories/perfil-repository";
import { AppError, UnexpectedError, UnprocessableEntityError } from "@/shared/domain/errors";
import type {
  AtualizarFotoUsuarioLogadoRequest,
  AtualizarFotoUsuarioLogadoResponse,
} from "@/shared/interfaces/http/usuarios/atualizar-foto-usuario-logado";

/** Mesmo limite do backend (2 MB). A foto já chega reduzida (cerca de 60 KB). */
const TAMANHO_MAXIMO_EM_BYTES = 2 * 1024 * 1024;

class AtualizarFotoPerfilService {
  constructor(private readonly perfilRepository: IPerfilRepository) {}

  async execute({ foto }: AtualizarFotoUsuarioLogadoRequest): Promise<AtualizarFotoUsuarioLogadoResponse> {
    try {
      if (foto.size > TAMANHO_MAXIMO_EM_BYTES) {
        throw new UnprocessableEntityError("A foto precisa ter no máximo 2 MB.");
      }
      return await this.perfilRepository.atualizarFoto({ foto });
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export { AtualizarFotoPerfilService };
