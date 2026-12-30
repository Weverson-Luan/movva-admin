/**
 * IMPORTS
 */
import { NotificacoesRepository } from "@/modules/notificacoes/data/repositories/notificacoes-repository";
import { BuscarNotificacaoService } from "@/modules/notificacoes/domain/use-cases/buscar-notificacao.service";
import { EnviarNotificacaoService } from "@/modules/notificacoes/domain/use-cases/enviar-notificacao.service";
import { ListarMotoristasForaDoEnvioService } from "@/modules/notificacoes/domain/use-cases/listar-motoristas-fora-do-envio.service";
import { ListarNotificacoesService } from "@/modules/notificacoes/domain/use-cases/listar-notificacoes.service";
import { ReenviarNotificacaoService } from "@/modules/notificacoes/domain/use-cases/reenviar-notificacao.service";
import { apiClient } from "@/shared/data/infra/http/axios";

const makeBuscarNotificacaoServiceFactory = () => new BuscarNotificacaoService(new NotificacoesRepository(apiClient));

const makeEnviarNotificacaoServiceFactory = () => new EnviarNotificacaoService(new NotificacoesRepository(apiClient));

const makeListarNotificacoesServiceFactory = () => new ListarNotificacoesService(new NotificacoesRepository(apiClient));

const makeListarMotoristasForaDoEnvioServiceFactory = () =>
  new ListarMotoristasForaDoEnvioService(new NotificacoesRepository(apiClient));

const makeReenviarNotificacaoServiceFactory = () =>
  new ReenviarNotificacaoService(new NotificacoesRepository(apiClient));

/**
 * EXPORTS
 */
export {
  makeBuscarNotificacaoServiceFactory,
  makeEnviarNotificacaoServiceFactory,
  makeListarMotoristasForaDoEnvioServiceFactory,
  makeListarNotificacoesServiceFactory,
  makeReenviarNotificacaoServiceFactory,
};
