/**
 * IMPORTS
 */
import type { PaginacaoRequest, PaginaResponse } from "@/shared/interfaces/http/api-response";

/** Situação da manutenção (enum `SituacaoManutencao`). A lançada no app nasce aguardando aprovação. */
type SituacaoManutencao =
  "aguardando_aprovacao" | "agendada" | "em_andamento" | "concluida" | "cancelada" | "reprovada";

/** Manutenção como a API devolve (contrato `Manutencao`); só os campos que o painel usa. */
type ManutencaoResponse = {
  id: string;
  placaVeiculo: string;
  nomeTipoManutencao: string;
  nomeFornecedor: string | null;
  situacao: SituacaoManutencao;
  descricao: string | null;
  /** Em reais; null = sem valor informado. */
  valorTotal: number | null;
  /** Quando o gestor aprovou ou reprovou; null = não avaliada. */
  avaliadaEm: string | null;
  /** Por que o gestor reprovou; null = não reprovada. */
  motivoReprovacao: string | null;
  criadoEm: string;
};

/** Resposta de GET /manutencoes (contrato `ManutencoesPaginadas`). */
type ManutencoesPaginadasResponse = PaginaResponse<ManutencaoResponse>;

/** Query de GET /manutencoes: as lançadas por um usuário, da mais recente para a mais antiga. */
type ListarManutencoesRequest = PaginacaoRequest & {
  /** Usuário que lançou (o login do motorista). */
  lancadoPorId: string;
};

/**
 * Corpo de PATCH /manutencoes/:id/avaliar (contrato `AvaliarManutencaoEntrada`). Aprovada vai para
 * `em_andamento`; reprovada exige o motivo. Só a `aguardando_aprovacao` é avaliada (409 se não).
 */
type AvaliarManutencaoRequest = {
  aprovada: boolean;
  motivoReprovacao?: string;
};

/**
 * EXPORTS
 */
export type {
  AvaliarManutencaoRequest,
  ListarManutencoesRequest,
  ManutencaoResponse,
  ManutencoesPaginadasResponse,
  SituacaoManutencao,
};
