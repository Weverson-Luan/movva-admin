/**
 * IMPORTS
 */
import { ViagensRepository } from "@/modules/viagens/data/repositories/viagens-repository";
import { AnexarDocumentoViagemService } from "@/modules/viagens/domain/use-cases/anexar-documento-viagem.service";
import { BuscarViagemService } from "@/modules/viagens/domain/use-cases/buscar-viagem.service";
import { CancelarViagemService } from "@/modules/viagens/domain/use-cases/cancelar-viagem.service";
import { CriarViagemService } from "@/modules/viagens/domain/use-cases/criar-viagem.service";
import { ExcluirDocumentoViagemService } from "@/modules/viagens/domain/use-cases/excluir-documento-viagem.service";
import { ListarViagensService } from "@/modules/viagens/domain/use-cases/listar-viagens.service";
import { apiClient } from "@/shared/data/infra/http/axios";

const makeAnexarDocumentoViagemServiceFactory = () =>
  new AnexarDocumentoViagemService(new ViagensRepository(apiClient));

const makeBuscarViagemServiceFactory = () => new BuscarViagemService(new ViagensRepository(apiClient));

const makeCancelarViagemServiceFactory = () => new CancelarViagemService(new ViagensRepository(apiClient));

const makeCriarViagemServiceFactory = () => new CriarViagemService(new ViagensRepository(apiClient));

const makeExcluirDocumentoViagemServiceFactory = () =>
  new ExcluirDocumentoViagemService(new ViagensRepository(apiClient));

const makeListarViagensServiceFactory = () => new ListarViagensService(new ViagensRepository(apiClient));

/**
 * EXPORTS
 */
export {
  makeAnexarDocumentoViagemServiceFactory,
  makeBuscarViagemServiceFactory,
  makeCancelarViagemServiceFactory,
  makeCriarViagemServiceFactory,
  makeExcluirDocumentoViagemServiceFactory,
  makeListarViagensServiceFactory,
};
