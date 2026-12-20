/**
 * IMPORTS
 */
import { Camera, ImagePlus, LoaderCircle } from "lucide-react";
import type { ChangeEvent } from "react";
import { TIPOS_DE_IMAGEM_ACEITOS } from "@/shared/utils/imagem/tipos-de-imagem-aceitos";
import { obterIniciais } from "@/shared/utils/iniciais";
import type { MotoristaFotoProps } from "./interface";
import { motoristaFotoVariants } from "./motorista-foto.variants";

// Foto de perfil do motorista; sem foto, as iniciais e a opção de adicionar uma.
const MotoristaFoto = ({ nome, foto, isEnviandoFoto, onSelecionarFoto }: MotoristaFotoProps) => {
  const styles = motoristaFotoVariants({ state: isEnviandoFoto ? "uploading" : "idle" });
  const AcaoIcone = foto ? Camera : ImagePlus;

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const arquivo = event.target.files?.[0];
    // Limpa para poder escolher o mesmo arquivo de novo.
    event.target.value = "";
    if (arquivo) onSelecionarFoto(arquivo);
  };

  return (
    <div className={styles.root()}>
      <div className={styles.avatar()}>
        {foto ? (
          <img src={foto} alt={`Foto de ${nome}`} className={styles.image()} />
        ) : (
          <span aria-hidden>{obterIniciais(nome)}</span>
        )}
        <span className={styles.overlay()} aria-hidden>
          <LoaderCircle size={24} className="animate-spin" />
        </span>
      </div>
      <label className={styles.action()}>
        <AcaoIcone size={14} aria-hidden />
        {isEnviandoFoto ? "Enviando…" : foto ? "Trocar foto" : "Adicionar foto"}
        <input
          type="file"
          accept={TIPOS_DE_IMAGEM_ACEITOS}
          className={styles.input()}
          onChange={handleChange}
          disabled={isEnviandoFoto}
        />
      </label>
    </div>
  );
};

/**
 * EXPORTS
 */
export { MotoristaFoto };
