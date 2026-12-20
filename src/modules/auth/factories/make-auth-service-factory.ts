/**
 * IMPORTS
 */
import { AuthRepository } from "@/modules/auth/data/repositories/auth-repository";
import { EntrarPainelService } from "@/modules/auth/domain/use-cases/entrar-painel.service";
import { SairService } from "@/modules/auth/domain/use-cases/sair.service";
import { apiClient } from "@/shared/data/infra/http/axios";

const authRepository = new AuthRepository(apiClient);

const makeEntrarPainelServiceFactory = () => new EntrarPainelService(authRepository);

const makeSairServiceFactory = () => new SairService(authRepository);

/**
 * EXPORTS
 */
export { makeEntrarPainelServiceFactory, makeSairServiceFactory };
