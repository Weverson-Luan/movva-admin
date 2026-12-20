/**
 * IMPORTS
 */
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { makeAtualizarFotoMotoristaServiceFactory } from "@/modules/motoristas/factories/make-motoristas-service-factory";
import { prepararFotoPerfil } from "@/shared/utils/imagem/preparar-foto-perfil";
import { showErrorToast, showSuccessToast } from "@/shared/utils/toast";
import { detalhesMotoristaQueryKey } from "./use-detalhes-motorista";

const atualizarFotoMotoristaService = makeAtualizarFotoMotoristaServiceFactory();

// Prepara a imagem no navegador (quadrado, 512 px, JPEG), envia e já mostra o detalhe que voltou.
const useAtualizarFotoMotorista = (motoristaId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["motoristas", "atualizar-foto", motoristaId],
    mutationFn: async (arquivo: File) => {
      const foto = await prepararFotoPerfil(arquivo);
      return atualizarFotoMotoristaService.execute({ motoristaId, foto });
    },
    onSuccess: (detalhes) => {
      queryClient.setQueryData(detalhesMotoristaQueryKey(motoristaId), detalhes);
      showSuccessToast("Foto do motorista atualizada.");
    },
    onError: showErrorToast,
  });
};

/**
 * EXPORTS
 */
export { useAtualizarFotoMotorista };
