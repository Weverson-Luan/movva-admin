/**
 * IMPORTS
 */

import type {
  CriarTipoAtividadeRequest,
  EditarTipoAtividadeRequest,
  TipoAtividadeDetalheResponse,
} from "@/shared/interfaces/http/tipos-atividades/tipo-atividade";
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
  criar(dados: CriarTipoAtividadeRequest): Promise<TipoAtividadeDetalheResponse>;
  buscarPorId(tipoAtividadeId: string): Promise<TipoAtividadeDetalheResponse>;
  /** Edita o tipo para todas as empresas. */
  editar(tipoAtividadeId: string, dados: EditarTipoAtividadeRequest): Promise<TipoAtividadeDetalheResponse>;
}

/**
 * EXPORTS
 */
export type { ITiposAtividadesRepository };
