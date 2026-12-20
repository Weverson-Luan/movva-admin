/**
 * IMPORTS
 */
import type {
  AbastecimentosPaginadosResponse,
  ListarAbastecimentosRequest,
} from "@/shared/interfaces/http/abastecimentos/abastecimento";
import type {
  AtividadesPaginadasResponse,
  ListarAtividadesRequest,
  TipoAtividadeResponse,
} from "@/shared/interfaces/http/atividades/atividade";
import type {
  AssinaturasJornadaResponse,
  ListarAssinaturasRequest,
} from "@/shared/interfaces/http/jornadas/assinatura-jornada";
import type {
  AvaliarManutencaoRequest,
  ListarManutencoesRequest,
  ManutencaoResponse,
  ManutencoesPaginadasResponse,
} from "@/shared/interfaces/http/manutencoes/manutencao";

/** O que o motorista registrou: as listas das abas do detalhe. */
interface IHistoricoMotoristaRepository {
  /** As atividades mais recentes do motorista (sem o nome do tipo: ver `listarTiposAtividades`). */
  listarAtividades(params: ListarAtividadesRequest): Promise<AtividadesPaginadasResponse>;
  /** Catálogo dos tipos de atividade, para dar nome às atividades. */
  listarTiposAtividades(): Promise<TipoAtividadeResponse[]>;
  /** As assinaturas de jornada mais recentes do motorista (concordou ou contestou). */
  listarAssinaturas(params: ListarAssinaturasRequest): Promise<AssinaturasJornadaResponse>;
  /** Os abastecimentos mais recentes do motorista. */
  listarAbastecimentos(params: ListarAbastecimentosRequest): Promise<AbastecimentosPaginadosResponse>;
  /** As manutenções mais recentes lançadas pelo login do motorista. */
  listarManutencoes(params: ListarManutencoesRequest): Promise<ManutencoesPaginadasResponse>;
  /** O gestor aprova ou reprova a manutenção lançada pelo motorista. */
  avaliarManutencao(manutencaoId: string, dados: AvaliarManutencaoRequest): Promise<ManutencaoResponse>;
}

/**
 * EXPORTS
 */
export type { IHistoricoMotoristaRepository };
