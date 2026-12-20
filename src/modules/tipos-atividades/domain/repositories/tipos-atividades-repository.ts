/**
 * IMPORTS
 */

import type {
  CriarTipoAtividadeRequest,
  TipoAtividadeCriadoResponse,
} from "@/shared/interfaces/http/tipos-atividades/criar-tipo-atividade";
import type {
  DefinirTipoAtividadeDaEmpresaRequest,
  ListarTiposAtividadesDaEmpresaRequest,
  TipoAtividadeDaEmpresaResponse,
} from "@/shared/interfaces/http/tipos-atividades/tipo-atividade-da-empresa";

interface ITiposAtividadesRepository {
  /** Os tipos de atividade da empresa, na ordem do app, com o ativo na empresa. */
  listarDaEmpresa(params: ListarTiposAtividadesDaEmpresaRequest): Promise<TipoAtividadeDaEmpresaResponse[]>;
  /** Liga ou desliga o tipo de atividade na empresa. */
  definirNaEmpresa(
    tipoAtividadeId: string,
    dados: DefinirTipoAtividadeDaEmpresaRequest,
  ): Promise<TipoAtividadeDaEmpresaResponse>;
  /** Cria um tipo de atividade para todas as empresas. */
  criar(dados: CriarTipoAtividadeRequest): Promise<TipoAtividadeCriadoResponse>;
}

/**
 * EXPORTS
 */
export type { ITiposAtividadesRepository };
