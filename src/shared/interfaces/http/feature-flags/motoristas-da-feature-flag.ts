/**
 * IMPORTS
 */
import type { FeatureFlagDaEmpresaResponse } from "./feature-flag-da-empresa";

/** Motorista da empresa numa feature flag (contrato `MotoristaDaFeatureFlag`). */
type MotoristaDaFeatureFlagResponse = {
  /** Usuário do motorista: é ele que recebe o valor próprio. */
  usuarioId: string;
  nome: string;
  matricula: string | null;
  /** Valor próprio do motorista; null = segue a empresa. */
  ativoDoMotorista: boolean | null;
};

/** GET /feature-flags/:id/motoristas: a flag na empresa e os motoristas dela, por nome. */
type MotoristasDaFeatureFlagResponse = {
  featureFlag: FeatureFlagDaEmpresaResponse;
  motoristas: MotoristaDaFeatureFlagResponse[];
};

/** Corpo de PUT /feature-flags/:id/usuarios/:usuarioId. */
type DefinirFeatureFlagDoMotoristaRequest = {
  ativo: boolean;
};

/**
 * EXPORTS
 */
export type { DefinirFeatureFlagDoMotoristaRequest, MotoristaDaFeatureFlagResponse, MotoristasDaFeatureFlagResponse };
