/**
 * IMPORTS
 */
import { MotoristasRepository } from "@/modules/motoristas/data/repositories/motoristas-repository";
import { AtualizarFotoMotoristaService } from "@/modules/motoristas/domain/use-cases/atualizar-foto-motorista.service";
import { BuscarDetalhesMotoristaService } from "@/modules/motoristas/domain/use-cases/buscar-detalhes-motorista.service";
import { CadastrarMotoristaService } from "@/modules/motoristas/domain/use-cases/cadastrar-motorista.service";
import { EditarCadastroMotoristaService } from "@/modules/motoristas/domain/use-cases/editar-cadastro-motorista.service";
import { ListarMotoristasService } from "@/modules/motoristas/domain/use-cases/listar-motoristas.service";
import { ListarMotoristasAtivosService } from "@/modules/motoristas/domain/use-cases/listar-motoristas-ativos.service";
import { apiClient } from "@/shared/data/infra/http/axios";

const makeListarMotoristasServiceFactory = () => new ListarMotoristasService(new MotoristasRepository(apiClient));

const makeListarMotoristasAtivosServiceFactory = () =>
  new ListarMotoristasAtivosService(new MotoristasRepository(apiClient));

const makeCadastrarMotoristaServiceFactory = () => new CadastrarMotoristaService(new MotoristasRepository(apiClient));
const makeBuscarDetalhesMotoristaServiceFactory = () =>
  new BuscarDetalhesMotoristaService(new MotoristasRepository(apiClient));
const makeAtualizarFotoMotoristaServiceFactory = () =>
  new AtualizarFotoMotoristaService(new MotoristasRepository(apiClient));
const makeEditarCadastroMotoristaServiceFactory = () =>
  new EditarCadastroMotoristaService(new MotoristasRepository(apiClient));

/**
 * EXPORTS
 */
export {
  makeAtualizarFotoMotoristaServiceFactory,
  makeBuscarDetalhesMotoristaServiceFactory,
  makeCadastrarMotoristaServiceFactory,
  makeEditarCadastroMotoristaServiceFactory,
  makeListarMotoristasAtivosServiceFactory,
  makeListarMotoristasServiceFactory,
};
