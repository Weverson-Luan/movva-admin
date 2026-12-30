/**
 * IMPORTS
 */

/** O navegador pode não abrir o formato (ex.: MOV em HEVC) nem avisar: não espera mais que isso. */
const TEMPO_MAXIMO_MS = 5_000;

/**
 * Duração do vídeo ou áudio, em segundos inteiros (no mínimo 1), lida no navegador. `null` quando
 * ele não consegue ler: o arquivo ainda pode ser enviado, só sem a duração.
 */
const lerDuracaoDaMidia = (arquivo: File, elemento: "video" | "audio"): Promise<number | null> =>
  new Promise((resolve) => {
    const url = URL.createObjectURL(arquivo);
    const midia = document.createElement(elemento);

    const terminar = (duracao: number | null) => {
      clearTimeout(limite);
      midia.onloadedmetadata = null;
      midia.onerror = null;
      midia.removeAttribute("src");
      URL.revokeObjectURL(url);
      resolve(duracao);
    };
    const limite = setTimeout(() => terminar(null), TEMPO_MAXIMO_MS);

    midia.preload = "metadata";
    midia.onloadedmetadata = () =>
      terminar(Number.isFinite(midia.duration) ? Math.max(1, Math.round(midia.duration)) : null);
    midia.onerror = () => terminar(null);
    midia.src = url;
  });

/**
 * EXPORTS
 */
export { lerDuracaoDaMidia };
