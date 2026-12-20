/**
 * IMPORTS
 */
import type { UsuarioLogadoResponse } from "@/shared/interfaces/http/auth/entrar-painel";

/** PUT /usuarios/me/foto (multipart): a imagem vai na parte `foto` (JPEG/PNG, até 2 MB). */
type AtualizarFotoUsuarioLogadoRequest = {
  foto: Blob;
};

/** Resposta: o usuário logado, com a URL nova em `foto`. */
type AtualizarFotoUsuarioLogadoResponse = UsuarioLogadoResponse;

/**
 * EXPORTS
 */
export type { AtualizarFotoUsuarioLogadoRequest, AtualizarFotoUsuarioLogadoResponse };
