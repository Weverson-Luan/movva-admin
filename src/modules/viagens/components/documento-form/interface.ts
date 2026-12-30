/**
 * IMPORTS
 */
import type { DocumentoFormViewModel } from "@/modules/viagens/presentation/view-model/use-documento-form-view-model";

type DocumentoFormProps = DocumentoFormViewModel & {
  textoEnviar: string;
  isEnviando: boolean;
};

/**
 * EXPORTS
 */
export type { DocumentoFormProps };
