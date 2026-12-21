/**
 * IMPORTS
 */
import type {
  CriarTipoManutencaoRequest,
  DefinirTipoManutencaoDaEmpresaRequest,
  ListarTiposManutencaoDaEmpresaRequest,
  TipoManutencaoDaEmpresaResponse,
} from "@/shared/interfaces/http/tipos-manutencao/tipo-manutencao-da-empresa";

interface ITiposManutencaoRepository {
  /** Os tipos globais e os da empresa, com o que está ligado nela. */
  listarDaEmpresa(params: ListarTiposManutencaoDaEmpresaRequest): Promise<TipoManutencaoDaEmpresaResponse[]>;
  /** Liga ou desliga o tipo na empresa. */
  definirNaEmpresa(
    tipoManutencaoId: string,
    dados: DefinirTipoManutencaoDaEmpresaRequest,
  ): Promise<TipoManutencaoDaEmpresaResponse>;
  /** Cria um tipo só para a empresa (nasce ligado). */
  criar(dados: CriarTipoManutencaoRequest): Promise<TipoManutencaoDaEmpresaResponse>;
}

/**
 * EXPORTS
 */
export type { ITiposManutencaoRepository };
