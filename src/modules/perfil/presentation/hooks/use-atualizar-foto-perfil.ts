/**
 * IMPORTS
 */
import { useMutation } from "@tanstack/react-query";
import { makeAtualizarFotoPerfilServiceFactory } from "@/modules/perfil/factories/make-perfil-service-factory";
import { useSessionStore } from "@/shared/data/store/session/session-store";
import { prepararFotoPerfil } from "@/shared/utils/imagem/preparar-foto-perfil";
import { showErrorToast, showSuccessToast } from "@/shared/utils/toast";

const atualizarFotoPerfilService = makeAtualizarFotoPerfilServiceFactory();

// Prepara a imagem no navegador (quadrado, 512 px, JPEG), envia e atualiza o usuário da sessão.
const useAtualizarFotoPerfil = () => {
  const atualizarUsuario = useSessionStore((state) => state.atualizarUsuario);

  return useMutation({
    mutationKey: ["perfil", "atualizar-foto"],
    mutationFn: async (arquivo: File) => {
      const foto = await prepararFotoPerfil(arquivo);
      return atualizarFotoPerfilService.execute({ foto });
    },
    onSuccess: (usuario) => {
      atualizarUsuario(usuario);
      showSuccessToast("Foto de perfil atualizada.");
    },
    onError: showErrorToast,
  });
};

/**
 * EXPORTS
 */
export { useAtualizarFotoPerfil };
