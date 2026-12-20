/**
 * IMPORTS
 */
import { UnprocessableEntityError } from "@/shared/domain/errors";

/** Lado da foto de perfil enviada: suficiente para avatar em tela retina. */
const LADO_EM_PX = 512;
const QUALIDADE_JPEG = 0.85;

/**
 * Recorta o centro da imagem em quadrado, reduz para 512 px e converte para JPEG no navegador.
 * Aceita o que o navegador souber abrir (JPEG, PNG, WEBP...): o backend recebe sempre JPEG.
 */
const prepararFotoPerfil = async (arquivo: File): Promise<Blob> => {
  if (!arquivo.type.startsWith("image/")) {
    throw new UnprocessableEntityError("Escolha uma imagem (JPG, PNG ou WEBP).");
  }

  const imagem = await createImageBitmap(arquivo).catch(() => {
    throw new UnprocessableEntityError("Não foi possível abrir esta imagem. Tente JPG ou PNG.");
  });

  const lado = Math.min(imagem.width, imagem.height);
  const canvas = document.createElement("canvas");
  canvas.width = LADO_EM_PX;
  canvas.height = LADO_EM_PX;
  const contexto = canvas.getContext("2d");
  if (!contexto) throw new UnprocessableEntityError("Seu navegador não conseguiu preparar a imagem.");

  contexto.drawImage(
    imagem,
    (imagem.width - lado) / 2,
    (imagem.height - lado) / 2,
    lado,
    lado,
    0,
    0,
    LADO_EM_PX,
    LADO_EM_PX,
  );
  imagem.close();

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new UnprocessableEntityError("Não foi possível preparar a imagem."))),
      "image/jpeg",
      QUALIDADE_JPEG,
    );
  });
};

/**
 * EXPORTS
 */
export { prepararFotoPerfil };
