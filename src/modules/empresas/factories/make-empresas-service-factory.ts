/**
 * IMPORTS
 */
import { EmpresasRepository } from "@/modules/empresas/data/repositories/empresas-repository";
import { BuscarEmpresaService } from "@/modules/empresas/domain/use-cases/buscar-empresa.service";
import { ListarEmpresasAtivasService } from "@/modules/empresas/domain/use-cases/listar-empresas-ativas.service";
import { apiClient } from "@/shared/data/infra/http/axios";

const makeListarEmpresasAtivasServiceFactory = () => new ListarEmpresasAtivasService(new EmpresasRepository(apiClient));

const makeBuscarEmpresaServiceFactory = () => new BuscarEmpresaService(new EmpresasRepository(apiClient));

/**
 * EXPORTS
 */
export { makeBuscarEmpresaServiceFactory, makeListarEmpresasAtivasServiceFactory };
