/**
 * IMPORTS
 */
import { useMutation } from "@tanstack/react-query";
import { makeEntrarPainelServiceFactory } from "@/modules/auth/factories/make-auth-service-factory";
import type { EntrarPainelRequest } from "@/shared/interfaces/http/auth/entrar-painel";
import { showErrorToast } from "@/shared/utils/toast";

const entrarPainelService = makeEntrarPainelServiceFactory();

// 401 (senha errada) e 403 (perfil sem acesso / inativo) chegam com a mensagem do backend.
const useEntrarPainel = () =>
  useMutation({
    mutationKey: ["auth", "entrar-painel"],
    mutationFn: (dados: EntrarPainelRequest) => entrarPainelService.execute(dados),
    onError: showErrorToast,
  });

/**
 * EXPORTS
 */
export { useEntrarPainel };
