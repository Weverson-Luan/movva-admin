/**
 * IMPORTS
 */
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import {
  makeListarAbastecimentosDoMotoristaServiceFactory,
  makeListarAssinaturasDoMotoristaServiceFactory,
  makeListarAtividadesDoMotoristaServiceFactory,
  makeListarManutencoesDoMotoristaServiceFactory,
} from "@/modules/motoristas/factories/make-historico-motorista-service-factory";
import type { PaginacaoRequest } from "@/shared/interfaces/http/api-response";
import { MOTORISTAS_QUERY_KEY } from "./use-motoristas";

const listarAtividadesService = makeListarAtividadesDoMotoristaServiceFactory();
const listarAssinaturasService = makeListarAssinaturasDoMotoristaServiceFactory();
const listarAbastecimentosService = makeListarAbastecimentosDoMotoristaServiceFactory();
const listarManutencoesService = makeListarManutencoesDoMotoristaServiceFactory();

/** Todas as páginas de uma lista do motorista: para invalidar depois de uma mudança. */
const historicoListaQueryKey = (motoristaId: string, lista: string) =>
  [...MOTORISTAS_QUERY_KEY, "historico", motoristaId, lista] as const;

const historicoQueryKey = (motoristaId: string, lista: string, { pagina, limite }: PaginacaoRequest) =>
  [...historicoListaQueryKey(motoristaId, lista), pagina, limite] as const;

// Cada aba busca só quando está aberta (`enabled`). Na troca de página, a anterior fica na tela
// até a nova chegar (`keepPreviousData`), sem piscar o skeleton. Erro vira toast no QueryCache
// (src/shared/data/infra/query-client.ts).
const useAtividadesDoMotorista = (motoristaId: string, paginacao: PaginacaoRequest, enabled: boolean) =>
  useQuery({
    queryKey: historicoQueryKey(motoristaId, "atividades", paginacao),
    queryFn: () => listarAtividadesService.execute(motoristaId, paginacao),
    enabled: enabled && Boolean(motoristaId),
    placeholderData: keepPreviousData,
  });

const useAssinaturasDoMotorista = (motoristaId: string, paginacao: PaginacaoRequest, enabled: boolean) =>
  useQuery({
    queryKey: historicoQueryKey(motoristaId, "assinaturas", paginacao),
    queryFn: () => listarAssinaturasService.execute(motoristaId, paginacao),
    enabled: enabled && Boolean(motoristaId),
    placeholderData: keepPreviousData,
  });

const useAbastecimentosDoMotorista = (motoristaId: string, paginacao: PaginacaoRequest, enabled: boolean) =>
  useQuery({
    queryKey: historicoQueryKey(motoristaId, "abastecimentos", paginacao),
    queryFn: () => listarAbastecimentosService.execute(motoristaId, paginacao),
    enabled: enabled && Boolean(motoristaId),
    placeholderData: keepPreviousData,
  });

/** A manutenção é ligada ao login: o `usuarioId` vem do detalhe do motorista. */
const useManutencoesDoMotorista = (
  motoristaId: string,
  usuarioId: string | undefined,
  paginacao: PaginacaoRequest,
  enabled: boolean,
) =>
  useQuery({
    queryKey: historicoQueryKey(motoristaId, "manutencoes", paginacao),
    queryFn: () => listarManutencoesService.execute(usuarioId ?? "", paginacao),
    enabled: enabled && Boolean(usuarioId),
    placeholderData: keepPreviousData,
  });

/**
 * EXPORTS
 */
export {
  historicoListaQueryKey,
  useAbastecimentosDoMotorista,
  useAssinaturasDoMotorista,
  useAtividadesDoMotorista,
  useManutencoesDoMotorista,
};
