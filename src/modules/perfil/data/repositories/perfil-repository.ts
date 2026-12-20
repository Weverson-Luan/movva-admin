/**
 * IMPORTS
 */
import type { AxiosInstance } from "axios";
import type { IPerfilRepository } from "@/modules/perfil/domain/repositories/perfil-repository";
import type { ApiResponse } from "@/shared/interfaces/http/api-response";
import type {
  AtualizarFotoUsuarioLogadoRequest,
  AtualizarFotoUsuarioLogadoResponse,
} from "@/shared/interfaces/http/usuarios/atualizar-foto-usuario-logado";

class PerfilRepository implements IPerfilRepository {
  constructor(private readonly http: AxiosInstance) {}

  async atualizarFoto({ foto }: AtualizarFotoUsuarioLogadoRequest): Promise<AtualizarFotoUsuarioLogadoResponse> {
    const formulario = new FormData();
    formulario.append("foto", foto, "foto-perfil.jpg");

    const { data } = await this.http.put<ApiResponse<AtualizarFotoUsuarioLogadoResponse>>(
      "/usuarios/me/foto",
      formulario,
    );
    return data.data;
  }
}

/**
 * EXPORTS
 */
export { PerfilRepository };
