/**
 * IMPORTS
 */
import type { MotoristaSelecionavelItem } from "@/modules/feature-flags/presentation/view-model/use-nova-feature-flag-view-model";

type SeletorDeMotoristasProps = {
  motoristas: MotoristaSelecionavelItem[];
  isLoading: boolean;
  textoVazio: string;
  onAlternarMotorista: (usuarioId: string, isEscolhido: boolean) => void;
};

/**
 * EXPORTS
 */
export type { SeletorDeMotoristasProps };
