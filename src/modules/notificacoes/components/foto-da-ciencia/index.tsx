/**
 * IMPORTS
 */
import { useState } from "react";
import { ImagemDialog } from "@/modules/notificacoes/components/imagem-dialog";
import { fotoDaCienciaVariants } from "./foto-da-ciencia.variants";
import type { FotoDaCienciaProps } from "./interface";

// A foto que o motorista tirou ao confirmar a ciência, para o gestor conferir. O clique amplia no modal.
const FotoDaCiencia = ({ foto: { href, descricao } }: FotoDaCienciaProps) => {
  const [isAmpliada, setIsAmpliada] = useState(false);
  const [isFalha, setIsFalha] = useState(false);
  const styles = fotoDaCienciaVariants();

  if (isFalha) return <p className={styles.failure()}>Não foi possível carregar a foto.</p>;

  return (
    <>
      <button
        type="button"
        onClick={() => setIsAmpliada(true)}
        aria-label={`Ampliar ${descricao}`}
        className={styles.button()}
      >
        <img src={href} alt={descricao} className={styles.image()} onError={() => setIsFalha(true)} />
      </button>
      <ImagemDialog aberto={isAmpliada} nome={descricao} href={href} onFechar={() => setIsAmpliada(false)} />
    </>
  );
};

/**
 * EXPORTS
 */
export { FotoDaCiencia };
