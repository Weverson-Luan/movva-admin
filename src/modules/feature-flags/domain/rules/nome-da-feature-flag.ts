/**
 * IMPORTS
 */
import type { FeatureFlagDaEmpresaResponse } from "@/shared/interfaces/http/feature-flags/feature-flag-da-empresa";

/** Nome para exibir: sem nome cadastrado, a chave. */
const nomeDaFeatureFlag = ({ nome, chave }: Pick<FeatureFlagDaEmpresaResponse, "nome" | "chave">) => nome ?? chave;

/**
 * EXPORTS
 */
export { nomeDaFeatureFlag };
