/**
 * IMPORTS
 */
import type { PaginaResponse } from "@/shared/interfaces/http/api-response";
import type {
  AnexarDocumentoViagemRequest,
  CriarViagemRequest,
  DocumentoViagemResponse,
  ListarViagensRequest,
  ViagemComParadasResponse,
  ViagemResponse,
} from "@/shared/interfaces/http/viagens/viagem";

interface IViagensRepository {
  /** Uma página das viagens da empresa, da mais recente para a mais antiga (sem as canceladas). */
  listar(params: ListarViagensRequest): Promise<PaginaResponse<ViagemResponse>>;
  buscarPorId(viagemId: string): Promise<ViagemComParadasResponse>;
  /** Cria a viagem em andamento e as paradas de uma vez. */
  criar(dados: CriarViagemRequest): Promise<ViagemComParadasResponse>;
  /** Cancela a viagem (sem volta): ela sai do app e libera o motorista e o veículo. */
  cancelar(viagemId: string): Promise<void>;
  anexarDocumento(dados: AnexarDocumentoViagemRequest): Promise<DocumentoViagemResponse>;
  excluirDocumento(viagemId: string, documentoId: string): Promise<void>;
}

/**
 * EXPORTS
 */
export type { IViagensRepository };
