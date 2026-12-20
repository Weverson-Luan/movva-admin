/**
 * IMPORTS
 */
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { EditarCadastroMotoristaEntrada } from "@/modules/motoristas/domain/use-cases/editar-cadastro-motorista.service";
import { makeEditarCadastroMotoristaServiceFactory } from "@/modules/motoristas/factories/make-motoristas-service-factory";
import { showErrorToast } from "@/shared/utils/toast";
import { detalhesMotoristaQueryKey } from "./use-detalhes-motorista";
import { MOTORISTAS_QUERY_KEY } from "./use-motoristas";

const editarCadastroMotoristaService = makeEditarCadastroMotoristaServiceFactory();

// 409 (CPF ou matrícula em uso) e 404 (outra empresa) chegam com a mensagem do backend.
// Salvou: o detalhe já mostra o que voltou e a lista (nome, situação) volta a ser buscada.
const useEditarCadastroMotorista = (motoristaId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["motoristas", "editar-cadastro", motoristaId],
    mutationFn: (dados: EditarCadastroMotoristaEntrada) => editarCadastroMotoristaService.execute(motoristaId, dados),
    onSuccess: (detalhes) => {
      queryClient.setQueryData(detalhesMotoristaQueryKey(motoristaId), detalhes);
      void queryClient.invalidateQueries({ queryKey: [...MOTORISTAS_QUERY_KEY, "lista"] });
    },
    onError: showErrorToast,
  });
};

/**
 * EXPORTS
 */
export { useEditarCadastroMotorista };
