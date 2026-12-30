/**
 * IMPORTS
 */
import type { DestinatarioItem } from "@/modules/notificacoes/presentation/view-model/use-nova-notificacao-view-model";

type SeletorDeDestinatariosProps = {
  motoristas: DestinatarioItem[];
  isLoading: boolean;
  textoVazio: string;
  onAlternarMotorista: (motoristaId: string, isEscolhido: boolean) => void;
};

/**
 * EXPORTS
 */
export type { SeletorDeDestinatariosProps };
