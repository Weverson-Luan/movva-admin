/**
 * IMPORTS
 */
import type { TipoAnexoNotificacao } from "@/shared/interfaces/http/notificacoes/notificacao";

type ArquivoEscolhido = { name: string; size: number };

const MAXIMO_DE_ANEXOS = 5;
const TAMANHO_MAXIMO_EM_MB = 25;
const BYTES_POR_MB = 1024 * 1024;

/** Os formatos que tocam no Android e no iOS, os mesmos que o backend confere pelos bytes. */
const TIPO_POR_EXTENSAO: Record<string, TipoAnexoNotificacao> = {
  jpg: "imagem",
  jpeg: "imagem",
  png: "imagem",
  mp4: "video",
  mov: "video",
  mp3: "audio",
  m4a: "audio",
  wav: "audio",
  pdf: "pdf",
};

/** Para o seletor de arquivos do navegador: ".jpg,.jpeg,.png…". */
const EXTENSOES_ACEITAS = Object.keys(TIPO_POR_EXTENSAO)
  .map((extensao) => `.${extensao}`)
  .join(",");

/** `null` = formato que o app não abre. */
const tipoDoAnexo = (nome: string): TipoAnexoNotificacao | null =>
  TIPO_POR_EXTENSAO[nome.split(".").pop()?.toLowerCase() ?? ""] ?? null;

/** Por que os arquivos não podem ser anexados; `null` = todos podem. */
const motivoDosAnexosInvalidos = (arquivos: ArquivoEscolhido[], jaAnexados: number): string | null => {
  if (jaAnexados + arquivos.length > MAXIMO_DE_ANEXOS) return `São no máximo ${MAXIMO_DE_ANEXOS} anexos.`;

  const semFormato = arquivos.find(({ name }) => tipoDoAnexo(name) === null);
  if (semFormato) {
    return `"${semFormato.name}" não é aceito. Use foto (JPG, PNG), vídeo (MP4, MOV), áudio (MP3, M4A, WAV) ou PDF.`;
  }

  const vazio = arquivos.find(({ size }) => size === 0);
  if (vazio) return `"${vazio.name}" está vazio.`;

  const grande = arquivos.find(({ size }) => size > TAMANHO_MAXIMO_EM_MB * BYTES_POR_MB);
  return grande ? `"${grande.name}" passa de ${TAMANHO_MAXIMO_EM_MB} MB.` : null;
};

/**
 * EXPORTS
 */
export { EXTENSOES_ACEITAS, MAXIMO_DE_ANEXOS, motivoDosAnexosInvalidos, TAMANHO_MAXIMO_EM_MB, tipoDoAnexo };
