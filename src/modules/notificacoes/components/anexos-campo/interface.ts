/**
 * IMPORTS
 */
import type { AnexosViewModel } from "@/modules/notificacoes/presentation/view-model/use-anexos-view-model";

type AnexosCampoProps = AnexosViewModel & {
  /** Enviando: não escolhe nem remove. */
  disabled: boolean;
};

/**
 * EXPORTS
 */
export type { AnexosCampoProps };
