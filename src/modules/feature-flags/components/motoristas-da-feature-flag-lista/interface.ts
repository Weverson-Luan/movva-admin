/**
 * IMPORTS
 */
import type {
  EscolhaDoMotorista,
  MotoristaDaFeatureFlagItem,
  OpcaoEscolha,
} from "@/modules/feature-flags/presentation/view-model/use-motoristas-da-feature-flag-view-model";

type MotoristasDaFeatureFlagListaProps = {
  itens: MotoristaDaFeatureFlagItem[];
  escolhas: OpcaoEscolha[];
  isLoading: boolean;
  textoVazio: string;
  onEscolher: (usuarioId: string, escolha: EscolhaDoMotorista) => void;
};

/**
 * EXPORTS
 */
export type { MotoristasDaFeatureFlagListaProps };
