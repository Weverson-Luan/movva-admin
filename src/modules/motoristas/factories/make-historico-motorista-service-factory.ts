/**
 * IMPORTS
 */
import { HistoricoMotoristaRepository } from "@/modules/motoristas/data/repositories/historico-motorista-repository";
import { AvaliarManutencaoService } from "@/modules/motoristas/domain/use-cases/avaliar-manutencao.service";
import { ListarAbastecimentosDoMotoristaService } from "@/modules/motoristas/domain/use-cases/listar-abastecimentos-do-motorista.service";
import { ListarAssinaturasDoMotoristaService } from "@/modules/motoristas/domain/use-cases/listar-assinaturas-do-motorista.service";
import { ListarAtividadesDoMotoristaService } from "@/modules/motoristas/domain/use-cases/listar-atividades-do-motorista.service";
import { ListarManutencoesDoMotoristaService } from "@/modules/motoristas/domain/use-cases/listar-manutencoes-do-motorista.service";
import { apiClient } from "@/shared/data/infra/http/axios";

const makeListarAtividadesDoMotoristaServiceFactory = () =>
  new ListarAtividadesDoMotoristaService(new HistoricoMotoristaRepository(apiClient));
const makeListarAssinaturasDoMotoristaServiceFactory = () =>
  new ListarAssinaturasDoMotoristaService(new HistoricoMotoristaRepository(apiClient));
const makeListarAbastecimentosDoMotoristaServiceFactory = () =>
  new ListarAbastecimentosDoMotoristaService(new HistoricoMotoristaRepository(apiClient));
const makeListarManutencoesDoMotoristaServiceFactory = () =>
  new ListarManutencoesDoMotoristaService(new HistoricoMotoristaRepository(apiClient));
const makeAvaliarManutencaoServiceFactory = () =>
  new AvaliarManutencaoService(new HistoricoMotoristaRepository(apiClient));

/**
 * EXPORTS
 */
export {
  makeAvaliarManutencaoServiceFactory,
  makeListarAbastecimentosDoMotoristaServiceFactory,
  makeListarAssinaturasDoMotoristaServiceFactory,
  makeListarAtividadesDoMotoristaServiceFactory,
  makeListarManutencoesDoMotoristaServiceFactory,
};
