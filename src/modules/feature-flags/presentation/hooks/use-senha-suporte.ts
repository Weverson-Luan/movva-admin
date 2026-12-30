/**
 * IMPORTS
 */
import { useQuery } from "@tanstack/react-query";
import { makeBuscarSenhaSuporteServiceFactory } from "@/modules/feature-flags/factories/make-feature-flags-service-factory";

const buscarSenhaSuporteService = makeBuscarSenhaSuporteServiceFactory();

const senhaSuporteQueryKey = (empresaId?: string) =>
  ["feature-flags", "senha-suporte", empresaId ?? "propria"] as const;

// `enabled`: o admin só busca depois de escolher a empresa.
const useSenhaSuporte = (empresaId: string | undefined, enabled: boolean) =>
  useQuery({
    queryKey: senhaSuporteQueryKey(empresaId),
    queryFn: () => buscarSenhaSuporteService.execute(empresaId),
    enabled,
  });

/**
 * EXPORTS
 */
export { senhaSuporteQueryKey, useSenhaSuporte };
