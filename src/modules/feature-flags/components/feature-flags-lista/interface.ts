/**
 * IMPORTS
 */
import type { FeatureFlagItem } from "@/modules/feature-flags/presentation/view-model/use-feature-flags-view-model";

type FeatureFlagsListaProps = {
  itens: FeatureFlagItem[];
  isLoading: boolean;
  /** Liga (`true`) ou desliga (`false`) a funcionalidade na empresa. */
  onAlternarFeatureFlag: (featureFlagId: string, ativo: boolean) => void;
  /** Abre os motoristas, para ligar ou desligar um a um. */
  onAbrirMotoristas: (featureFlagId: string) => void;
  /** Edita nome e descrição; o lápis só aparece nas criadas pela empresa. */
  onEditar: (featureFlagId: string) => void;
};

/**
 * EXPORTS
 */
export type { FeatureFlagsListaProps };
