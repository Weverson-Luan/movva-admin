/**
 * IMPORTS
 */
import type { ITiposManutencaoRepository } from "@/modules/tipos-manutencao/domain/repositories/tipos-manutencao-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type {
  CategoriaTipoManutencao,
  TipoManutencaoDaEmpresaResponse,
} from "@/shared/interfaces/http/tipos-manutencao/tipo-manutencao-da-empresa";

type CriarTipoManutencaoEntrada = {
  nome: string;
  categoria: CategoriaTipoManutencao;
  /** Vazio = sem descrição. */
  descricao: string;
  /** Só o admin (sem empresa na sessão) informa; o gestor usa a própria. */
  empresaId?: string;
};

/**
 * Cria um tipo de manutenção só para a empresa; nasce ligado. Nome repetido (de um global ou da
 * empresa) responde 409 com a mensagem do backend.
 */
class CriarTipoManutencaoService {
  constructor(private readonly tiposManutencaoRepository: ITiposManutencaoRepository) {}

  async execute({
    nome,
    categoria,
    descricao,
    empresaId,
  }: CriarTipoManutencaoEntrada): Promise<TipoManutencaoDaEmpresaResponse> {
    try {
      const descricaoLimpa = descricao.trim();
      return await this.tiposManutencaoRepository.criar({
        nome: nome.trim(),
        categoria,
        descricao: descricaoLimpa === "" ? null : descricaoLimpa,
        ...(empresaId ? { empresaId } : {}),
      });
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export type { CriarTipoManutencaoEntrada };
export { CriarTipoManutencaoService };
