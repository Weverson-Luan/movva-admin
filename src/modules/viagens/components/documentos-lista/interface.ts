/**
 * IMPORTS
 */
import type { DocumentoItem } from "@/modules/viagens/presentation/view-model/opcoes-viagem";

type DocumentosListaProps = {
  documentos: DocumentoItem[];
  /** Sem ele, a lista é só leitura. */
  onRemover?: (documentoId: string) => void;
};

/**
 * EXPORTS
 */
export type { DocumentosListaProps };
