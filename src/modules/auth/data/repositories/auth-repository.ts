/**
 * IMPORTS
 */
import type { AxiosInstance } from "axios";
import type { IAuthRepository } from "@/modules/auth/domain/repositories/auth-repository";
import type { ApiResponse } from "@/shared/interfaces/http/api-response";
import type { EntrarPainelRequest, EntrarPainelResponse } from "@/shared/interfaces/http/auth/entrar-painel";
import type { TokenRenovacaoRequest } from "@/shared/interfaces/http/auth/sessao";

class AuthRepository implements IAuthRepository {
  constructor(private readonly http: AxiosInstance) {}

  async entrarPainel(dados: EntrarPainelRequest): Promise<EntrarPainelResponse> {
    const { data } = await this.http.post<ApiResponse<EntrarPainelResponse>>("/autenticacao/entrar-painel", dados);
    return data.data;
  }

  async sair(dados: TokenRenovacaoRequest): Promise<void> {
    await this.http.post("/autenticacao/sair", dados);
  }
}

/**
 * EXPORTS
 */
export { AuthRepository };
