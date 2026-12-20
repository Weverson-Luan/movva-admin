/**
 * IMPORTS
 */
import { Camera, LoaderCircle } from "lucide-react";
import type { ChangeEvent } from "react";
import { TIPOS_DE_IMAGEM_ACEITOS } from "@/shared/utils/imagem/tipos-de-imagem-aceitos";
import { obterIniciais } from "@/shared/utils/iniciais";
import type { UserAvatarProps } from "./interface";
import { userAvatarVariants } from "./user-menu.variants";

// Avatar clicável: abre o seletor de imagem para trocar a foto de perfil.
const UserAvatar = ({ usuarioNome, usuarioFoto, isEnviandoFoto, onSelecionarFoto }: UserAvatarProps) => {
  const styles = userAvatarVariants({ state: isEnviandoFoto ? "uploading" : "idle" });

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const arquivo = event.target.files?.[0];
    // Limpa para poder escolher o mesmo arquivo de novo.
    event.target.value = "";
    if (arquivo) onSelecionarFoto(arquivo);
  };

  return (
    <label className={styles.root()} title="Trocar foto de perfil">
      {usuarioFoto ? (
        <img src={usuarioFoto} alt={`Foto de ${usuarioNome}`} className={styles.image()} />
      ) : (
        <span aria-hidden>{obterIniciais(usuarioNome)}</span>
      )}
      <span className={styles.overlay()} aria-hidden>
        {isEnviandoFoto ? <LoaderCircle size={16} className="animate-spin" /> : <Camera size={16} />}
      </span>
      <input
        type="file"
        accept={TIPOS_DE_IMAGEM_ACEITOS}
        className={styles.input()}
        onChange={handleChange}
        disabled={isEnviandoFoto}
        aria-label="Trocar foto de perfil"
      />
    </label>
  );
};

/**
 * EXPORTS
 */
export { UserAvatar };
