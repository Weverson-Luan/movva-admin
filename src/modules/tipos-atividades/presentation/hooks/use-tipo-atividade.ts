/**
 * IMPORTS
 */
import { useQuery } from "@tanstack/react-query";
import { makeBuscarTipoAtividadeServiceFactory } from "@/modules/tipos-atividades/factories/make-tipos-atividades-service-factory";

const buscarTipoAtividadeService = makeBuscarTipoAtividadeServiceFactory();

// Erro (ex.: 404) vira toast no QueryCache. Sem id (tipo novo), não busca.
const useTipoAtividade = (tipoAtividadeId: string | null) =>
  useQuery({
    queryKey: ["tipos-atividades", "detalhe", tipoAtividadeId],
    queryFn: () => buscarTipoAtividadeService.execute(tipoAtividadeId as string),
    enabled: tipoAtividadeId !== null,
  });

/**
 * EXPORTS
 */
export { useTipoAtividade };
