/**
 * IMPORTS
 */
import type {
  EmpresaResponse,
  EmpresasPaginadasResponse,
  ListarEmpresasRequest,
} from "@/shared/interfaces/http/empresas/empresa";

interface IEmpresasRepository {
  /** Uma página de empresas. */
  listar(params: ListarEmpresasRequest): Promise<EmpresasPaginadasResponse>;
  /** Uma empresa pelo id. */
  buscarPorId(id: string): Promise<EmpresaResponse>;
}

/**
 * EXPORTS
 */
export type { IEmpresasRepository };
