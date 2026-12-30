/**
 * IMPORTS
 */
import { useState } from "react";
import { ICONE_POR_TIPO } from "@/modules/notificacoes/components/anexos-campo/constants";
import { ImagemDialog } from "@/modules/notificacoes/components/imagem-dialog";
import { anexosDaNotificacaoVariants } from "./anexos-da-notificacao.variants";
import type { AnexoItemProps } from "./interface";
import { VisualizacaoDoAnexo } from "./visualizacao-do-anexo";

// Um arquivo: o vídeo toca aqui mesmo (sem link), a foto amplia no modal e o resto abre em outra aba.
const AnexoItem = ({ anexo }: AnexoItemProps) => {
  const [isAmpliada, setIsAmpliada] = useState(false);
  const [isFalha, setIsFalha] = useState(false);
  const styles = anexosDaNotificacaoVariants();
  const Icone = ICONE_POR_TIPO[anexo.tipo];
  const isImagem = anexo.tipo === "imagem";
  const temLink = !isImagem && anexo.tipo !== "video";
  const handleAmpliar = () => setIsAmpliada(true);

  return (
    <li className={styles.item()}>
      <div className={styles.header()}>
        <Icone size={20} className={styles.icon()} aria-hidden />
        <div className={styles.texts()}>
          <span className={styles.name()}>{anexo.nome}</span>
          <span className={styles.detail()}>{anexo.detalhe}</span>
        </div>
        {isImagem && !isFalha ? (
          <button
            type="button"
            onClick={handleAmpliar}
            aria-label={`Visualizar ${anexo.nome}`}
            className={styles.link()}
          >
            Visualizar
          </button>
        ) : null}
        {temLink ? (
          <a
            href={anexo.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`Visualizar ${anexo.nome} em outra aba`}
            className={styles.link()}
          >
            Visualizar
          </a>
        ) : null}
      </div>
      <VisualizacaoDoAnexo anexo={anexo} isFalha={isFalha} onFalha={() => setIsFalha(true)} onAmpliar={handleAmpliar} />
      {isImagem ? (
        <ImagemDialog aberto={isAmpliada} nome={anexo.nome} href={anexo.href} onFechar={() => setIsAmpliada(false)} />
      ) : null}
    </li>
  );
};

/**
 * EXPORTS
 */
export { AnexoItem };
