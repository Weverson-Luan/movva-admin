/**
 * IMPORTS
 */
import { FileText, Image, type LucideIcon, Mic, Video } from "lucide-react";
import type { TipoAnexoNotificacao } from "@/shared/interfaces/http/notificacoes/notificacao";

const ICONE_POR_TIPO: Record<TipoAnexoNotificacao, LucideIcon> = {
  imagem: Image,
  video: Video,
  audio: Mic,
  pdf: FileText,
};

/**
 * EXPORTS
 */
export { ICONE_POR_TIPO };
