/**
 * IMPORTS
 */
import { useInfiniteQuery } from "@tanstack/react-query";
import { makeLinhaDoTempoServiceFactory } from "@/modules/dashboard/factories/make-linha-do-tempo-service-factory";
import type { CursorLinhaDoTempoResponse } from "@/shared/interfaces/http/dashboard/linha-do-tempo";

const linhaDoTempoService = makeLinhaDoTempoServiceFactory();

/** De quanto em quanto tempo a linha do tempo busca o que há de novo. */
const INTERVALO_ATUALIZACAO_MS = 60_000;

// Erro vira toast no QueryCache (src/shared/data/infra/query-client.ts).
// O cache fica só na memória: o F5 sempre busca de novo. No polling, o React Query refaz as
// páginas já abertas em sequência, recalculando o cursor de cada uma a partir da anterior.
const useLinhaDoTempo = (empresaId?: string) =>
  useInfiniteQuery({
    queryKey: ["dashboard", "linha-do-tempo", empresaId ?? "todas"],
    queryFn: ({ pageParam }) => linhaDoTempoService.execute(empresaId, pageParam),
    initialPageParam: undefined as CursorLinhaDoTempoResponse | undefined,
    getNextPageParam: (ultimaPagina) => ultimaPagina.proximoCursor ?? undefined,
    // Sempre "velha": voltar para a dashboard já busca o que mudou.
    staleTime: 0,
    refetchInterval: INTERVALO_ATUALIZACAO_MS,
  });

/**
 * EXPORTS
 */
export { INTERVALO_ATUALIZACAO_MS, useLinhaDoTempo };
