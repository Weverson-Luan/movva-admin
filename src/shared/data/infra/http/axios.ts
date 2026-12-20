/**
 * IMPORTS
 */
import axios, { type InternalAxiosRequestConfig, isAxiosError } from "axios";
import { brand } from "@/shared/brand/brand";
import { queryClient } from "@/shared/data/infra/query-client";
import { useSessionStore } from "@/shared/data/store/session/session-store";
import { SessaoEncerradaError } from "@/shared/domain/errors";
import type { ApiResponse } from "@/shared/interfaces/http/api-response";
import type { SessaoResponse, TokenRenovacaoRequest } from "@/shared/interfaces/http/auth/sessao";
import { mapHttpError } from "./http-error-mapper";

const ROTA_ATUALIZAR_SESSAO = "/autenticacao/atualizar";

// Rotas em que 401 é resposta de negócio (senha errada, token de renovação inválido): não renovam.
const ROTAS_SEM_RENOVACAO = ["/autenticacao/entrar-painel", ROTA_ATUALIZAR_SESSAO];

type RequisicaoComRetentativa = InternalAxiosRequestConfig & { jaRenovou?: boolean };

// Única instância HTTP. Base: `api[APP_ENV]` do cliente.
const apiClient = axios.create({
  baseURL: brand.apiUrl,
  timeout: 15000,
});

// Toda chamada leva o token do gestor logado, lido na hora (vale logo depois do login).
apiClient.interceptors.request.use((config) => {
  const { tokenAcesso } = useSessionStore.getState();
  if (tokenAcesso) config.headers.Authorization = `Bearer ${tokenAcesso}`;
  return config;
});

/** Token novo; `encerrada` quando a API recusou a sessão; `falhou` quando não deu para saber (rede). */
type ResultadoRenovacao = { tokenAcesso: string } | "encerrada" | "falhou";

// A API recusou a sessão (revogada por login em outro aparelho, por troca de senha ou vencida):
// sai da conta, apaga o cache do usuário e o guard de rota leva ao login, que explica o motivo.
const sairPorSessaoRecusada = () => {
  useSessionStore.getState().encerrarSessao("sessao-recusada");
  queryClient.clear();
};

// Várias chamadas com 401 ao mesmo tempo esperam a MESMA renovação (o token de renovação é de uso único).
let renovacaoEmAndamento: Promise<ResultadoRenovacao> | null = null;

const renovarSessao = (): Promise<ResultadoRenovacao> => {
  renovacaoEmAndamento ??= (async (): Promise<ResultadoRenovacao> => {
    const { tokenRenovacao, atualizarTokens } = useSessionStore.getState();
    if (!tokenRenovacao) return "encerrada";

    try {
      const { data } = await apiClient.post<ApiResponse<SessaoResponse>>(ROTA_ATUALIZAR_SESSAO, {
        tokenRenovacao,
      } satisfies TokenRenovacaoRequest);
      atualizarTokens(data.data);
      return { tokenAcesso: data.data.tokenAcesso };
    } catch (erro) {
      // Só a resposta 401 da API prova que a sessão acabou; sem rede o usuário continua logado.
      if (isAxiosError(erro) && erro.response?.status === 401) {
        sairPorSessaoRecusada();
        return "encerrada";
      }
      return "falhou";
    } finally {
      renovacaoEmAndamento = null;
    }
  })();

  return renovacaoEmAndamento;
};

// 401 numa rota comum: renova uma vez e repete. Todo erro sai convertido em AppError.
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const requisicao = isAxiosError(error) ? (error.config as RequisicaoComRetentativa | undefined) : undefined;
    const podeRenovar =
      isAxiosError(error) &&
      error.response?.status === 401 &&
      requisicao &&
      !requisicao.jaRenovou &&
      !ROTAS_SEM_RENOVACAO.includes(requisicao.url ?? "");

    if (podeRenovar) {
      requisicao.jaRenovou = true;
      const resultado = await renovarSessao();
      if (resultado === "encerrada") return Promise.reject(new SessaoEncerradaError());
      if (resultado !== "falhou") {
        requisicao.headers.Authorization = `Bearer ${resultado.tokenAcesso}`;
        return apiClient(requisicao);
      }
    }

    return Promise.reject(mapHttpError(error));
  },
);

/**
 * EXPORTS
 */
export { apiClient };
