/**
 * IMPORTS
 */
import type {
  CriarFeatureFlagDaEmpresaRequest,
  DefinirFeatureFlagDaEmpresaRequest,
  EditarFeatureFlagDaEmpresaRequest,
  FeatureFlagDaEmpresaResponse,
  ListarFeatureFlagsDaEmpresaRequest,
} from "@/shared/interfaces/http/feature-flags/feature-flag-da-empresa";
import type {
  DefinirFeatureFlagDoMotoristaRequest,
  MotoristasDaFeatureFlagResponse,
} from "@/shared/interfaces/http/feature-flags/motoristas-da-feature-flag";
import type {
  DefinirSenhaSuporteRequest,
  SenhaSuporteResponse,
} from "@/shared/interfaces/http/feature-flags/senha-suporte";

interface IFeatureFlagsRepository {
  /** Todas as funcionalidades, com o que está ligado na empresa. */
  listarDaEmpresa(params: ListarFeatureFlagsDaEmpresaRequest): Promise<FeatureFlagDaEmpresaResponse[]>;
  /** Cria a funcionalidade só para a empresa: desligada, menos para os motoristas escolhidos. */
  criarNaEmpresa(dados: CriarFeatureFlagDaEmpresaRequest): Promise<FeatureFlagDaEmpresaResponse>;
  /** Edita o nome e a descrição de uma funcionalidade criada pela empresa. */
  editarNaEmpresa(
    featureFlagId: string,
    dados: EditarFeatureFlagDaEmpresaRequest,
  ): Promise<FeatureFlagDaEmpresaResponse>;
  /** Liga ou desliga a funcionalidade na empresa. */
  definirNaEmpresa(
    featureFlagId: string,
    dados: DefinirFeatureFlagDaEmpresaRequest,
  ): Promise<FeatureFlagDaEmpresaResponse>;
  /** Os motoristas da empresa, com o valor próprio de cada um na funcionalidade. */
  listarMotoristas(
    featureFlagId: string,
    params: ListarFeatureFlagsDaEmpresaRequest,
  ): Promise<MotoristasDaFeatureFlagResponse>;
  /** Liga ou desliga só para o motorista: vence o valor da empresa. */
  definirNoMotorista(
    featureFlagId: string,
    usuarioId: string,
    dados: DefinirFeatureFlagDoMotoristaRequest,
  ): Promise<void>;
  /** Apaga o valor próprio: o motorista volta a seguir a empresa. */
  removerDoMotorista(featureFlagId: string, usuarioId: string): Promise<void>;
  /** Diz se a empresa já tem senha do suporte. */
  buscarSenhaSuporte(params: ListarFeatureFlagsDaEmpresaRequest): Promise<SenhaSuporteResponse>;
  /** Define ou troca a senha que o suporte digita no app do motorista. */
  definirSenhaSuporte(dados: DefinirSenhaSuporteRequest): Promise<SenhaSuporteResponse>;
}

/**
 * EXPORTS
 */
export type { IFeatureFlagsRepository };
