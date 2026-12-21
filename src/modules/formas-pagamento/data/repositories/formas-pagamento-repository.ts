/**
 * IMPORTS
 */
import type { AxiosInstance } from "axios";
import type { IFormasPagamentoRepository } from "@/modules/formas-pagamento/domain/repositories/formas-pagamento-repository";
import type { ApiResponse } from "@/shared/interfaces/http/api-response";
import type {
  CriarFormaPagamentoRequest,
  DefinirFormaPagamentoDaEmpresaRequest,
  FormaPagamento,
  FormaPagamentoDaEmpresaResponse,
  ListarFormasPagamentoDaEmpresaRequest,
} from "@/shared/interfaces/http/formas-pagamento/forma-pagamento-da-empresa";

class FormasPagamentoRepository implements IFormasPagamentoRepository {
  constructor(private readonly http: AxiosInstance) {}

  async listarDaEmpresa(params: ListarFormasPagamentoDaEmpresaRequest): Promise<FormaPagamentoDaEmpresaResponse[]> {
    const { data } = await this.http.get<ApiResponse<FormaPagamentoDaEmpresaResponse[]>>("/formas-pagamento/empresa", {
      params,
    });
    return data.data;
  }

  async definirNaEmpresa(
    forma: FormaPagamento,
    dados: DefinirFormaPagamentoDaEmpresaRequest,
  ): Promise<FormaPagamentoDaEmpresaResponse> {
    const { data } = await this.http.patch<ApiResponse<FormaPagamentoDaEmpresaResponse>>(
      `/formas-pagamento/${forma}/empresa`,
      dados,
    );
    return data.data;
  }

  async criar(dados: CriarFormaPagamentoRequest): Promise<FormaPagamentoDaEmpresaResponse> {
    const { data } = await this.http.post<ApiResponse<FormaPagamentoDaEmpresaResponse>>("/formas-pagamento", dados);
    return data.data;
  }
}

/**
 * EXPORTS
 */
export { FormasPagamentoRepository };
