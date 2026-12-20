/**
 * IMPORTS
 */
import type { IEmpresasRepository } from "@/modules/empresas/domain/repositories/empresas-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { EmpresaResponse } from "@/shared/interfaces/http/empresas/empresa";

/** Maior página que o backend aceita: uma chamada cobre as empresas de um cliente. */
const LIMITE_POR_PAGINA = 100;

/** Empresas ativas, em ordem de nome (fantasia, senão razão social), para escolher numa lista. */
class ListarEmpresasAtivasService {
  constructor(private readonly empresasRepository: IEmpresasRepository) {}

  async execute(): Promise<EmpresaResponse[]> {
    try {
      const { itens } = await this.empresasRepository.listar({ pagina: 1, limite: LIMITE_POR_PAGINA });
      const nome = (empresa: EmpresaResponse) => empresa.nomeFantasia ?? empresa.razaoSocial;
      return itens.filter((empresa) => empresa.ativo).sort((a, b) => nome(a).localeCompare(nome(b), "pt-BR"));
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export { ListarEmpresasAtivasService };
