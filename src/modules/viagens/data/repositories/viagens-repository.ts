/**
 * IMPORTS
 */
import type { AxiosInstance } from "axios";
import type { IViagensRepository } from "@/modules/viagens/domain/repositories/viagens-repository";
import type { ApiResponse, PaginaResponse } from "@/shared/interfaces/http/api-response";
import type {
  AnexarDocumentoViagemRequest,
  CriarViagemRequest,
  DocumentoViagemResponse,
  ListarViagensRequest,
  ViagemComParadasResponse,
  ViagemResponse,
} from "@/shared/interfaces/http/viagens/viagem";

/** O PDF tem até 10 MB: numa conexão lenta passa do tempo padrão do cliente HTTP. */
const TEMPO_DO_ENVIO_DO_PDF_MS = 60_000;

class ViagensRepository implements IViagensRepository {
  constructor(private readonly http: AxiosInstance) {}

  async listar(params: ListarViagensRequest): Promise<PaginaResponse<ViagemResponse>> {
    const { data } = await this.http.get<ApiResponse<PaginaResponse<ViagemResponse>>>("/viagens", { params });
    return data.data;
  }

  async buscarPorId(viagemId: string): Promise<ViagemComParadasResponse> {
    const { data } = await this.http.get<ApiResponse<ViagemComParadasResponse>>(`/viagens/${viagemId}`);
    return data.data;
  }

  async criar(dados: CriarViagemRequest): Promise<ViagemComParadasResponse> {
    const { data } = await this.http.post<ApiResponse<ViagemComParadasResponse>>("/viagens", dados);
    return data.data;
  }

  async cancelar(viagemId: string): Promise<void> {
    await this.http.patch(`/viagens/${viagemId}`, { ativo: false });
  }

  async anexarDocumento({
    viagemId,
    documento,
    arquivo,
  }: AnexarDocumentoViagemRequest): Promise<DocumentoViagemResponse> {
    const formulario = new FormData();
    formulario.append("documento", JSON.stringify(documento));
    if (arquivo) formulario.append("arquivo", arquivo, arquivo.name);
    const { data } = await this.http.post<ApiResponse<DocumentoViagemResponse>>(
      `/viagens/${viagemId}/documentos`,
      formulario,
      { timeout: TEMPO_DO_ENVIO_DO_PDF_MS },
    );
    return data.data;
  }

  async excluirDocumento(viagemId: string, documentoId: string): Promise<void> {
    await this.http.delete(`/viagens/${viagemId}/documentos/${documentoId}`);
  }
}

/**
 * EXPORTS
 */
export { ViagensRepository };
