/**
 * IMPORTS
 */
import { PerfilRepository } from "@/modules/perfil/data/repositories/perfil-repository";
import { AtualizarFotoPerfilService } from "@/modules/perfil/domain/use-cases/atualizar-foto-perfil.service";
import { apiClient } from "@/shared/data/infra/http/axios";

const makeAtualizarFotoPerfilServiceFactory = () => new AtualizarFotoPerfilService(new PerfilRepository(apiClient));

/**
 * EXPORTS
 */
export { makeAtualizarFotoPerfilServiceFactory };
