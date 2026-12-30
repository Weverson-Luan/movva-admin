/**
 * IMPORTS
 */
import { FeatureFlagsRepository } from "@/modules/feature-flags/data/repositories/feature-flags-repository";
import { BuscarSenhaSuporteService } from "@/modules/feature-flags/domain/use-cases/buscar-senha-suporte.service";
import { CriarFeatureFlagDaEmpresaService } from "@/modules/feature-flags/domain/use-cases/criar-feature-flag-da-empresa.service";
import { DefinirFeatureFlagDaEmpresaService } from "@/modules/feature-flags/domain/use-cases/definir-feature-flag-da-empresa.service";
import { DefinirFeatureFlagDoMotoristaService } from "@/modules/feature-flags/domain/use-cases/definir-feature-flag-do-motorista.service";
import { DefinirSenhaSuporteService } from "@/modules/feature-flags/domain/use-cases/definir-senha-suporte.service";
import { EditarFeatureFlagDaEmpresaService } from "@/modules/feature-flags/domain/use-cases/editar-feature-flag-da-empresa.service";
import { ListarFeatureFlagsDaEmpresaService } from "@/modules/feature-flags/domain/use-cases/listar-feature-flags-da-empresa.service";
import { ListarMotoristasDaFeatureFlagService } from "@/modules/feature-flags/domain/use-cases/listar-motoristas-da-feature-flag.service";
import { apiClient } from "@/shared/data/infra/http/axios";

const makeListarFeatureFlagsDaEmpresaServiceFactory = () =>
  new ListarFeatureFlagsDaEmpresaService(new FeatureFlagsRepository(apiClient));

const makeCriarFeatureFlagDaEmpresaServiceFactory = () =>
  new CriarFeatureFlagDaEmpresaService(new FeatureFlagsRepository(apiClient));

const makeEditarFeatureFlagDaEmpresaServiceFactory = () =>
  new EditarFeatureFlagDaEmpresaService(new FeatureFlagsRepository(apiClient));

const makeDefinirFeatureFlagDaEmpresaServiceFactory = () =>
  new DefinirFeatureFlagDaEmpresaService(new FeatureFlagsRepository(apiClient));

const makeListarMotoristasDaFeatureFlagServiceFactory = () =>
  new ListarMotoristasDaFeatureFlagService(new FeatureFlagsRepository(apiClient));

const makeDefinirFeatureFlagDoMotoristaServiceFactory = () =>
  new DefinirFeatureFlagDoMotoristaService(new FeatureFlagsRepository(apiClient));

const makeBuscarSenhaSuporteServiceFactory = () => new BuscarSenhaSuporteService(new FeatureFlagsRepository(apiClient));

const makeDefinirSenhaSuporteServiceFactory = () =>
  new DefinirSenhaSuporteService(new FeatureFlagsRepository(apiClient));

/**
 * EXPORTS
 */
export {
  makeBuscarSenhaSuporteServiceFactory,
  makeCriarFeatureFlagDaEmpresaServiceFactory,
  makeDefinirFeatureFlagDaEmpresaServiceFactory,
  makeDefinirFeatureFlagDoMotoristaServiceFactory,
  makeDefinirSenhaSuporteServiceFactory,
  makeEditarFeatureFlagDaEmpresaServiceFactory,
  makeListarFeatureFlagsDaEmpresaServiceFactory,
  makeListarMotoristasDaFeatureFlagServiceFactory,
};
