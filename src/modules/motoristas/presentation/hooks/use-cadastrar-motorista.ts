/**
 * IMPORTS
 */
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { CadastrarMotoristaEntrada } from "@/modules/motoristas/domain/use-cases/cadastrar-motorista.service";
import { makeCadastrarMotoristaServiceFactory } from "@/modules/motoristas/factories/make-motoristas-service-factory";
import { showErrorToast } from "@/shared/utils/toast";
import { MOTORISTAS_QUERY_KEY } from "./use-motoristas";

const cadastrarMotoristaService = makeCadastrarMotoristaServiceFactory();

// 409 (login, CPF ou matrícula em uso) e 404 (empresa) chegam com a mensagem do backend.
// Cadastrou: a lista de motoristas volta a ser buscada.
const useCadastrarMotorista = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["motoristas", "cadastrar"],
    mutationFn: (dados: CadastrarMotoristaEntrada) => cadastrarMotoristaService.execute(dados),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: MOTORISTAS_QUERY_KEY }),
    onError: showErrorToast,
  });
};

/**
 * EXPORTS
 */
export { useCadastrarMotorista };
