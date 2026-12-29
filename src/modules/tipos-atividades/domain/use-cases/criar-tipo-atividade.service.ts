/**
 * IMPORTS
 */
import type { ITiposAtividadesRepository } from "@/modules/tipos-atividades/domain/repositories/tipos-atividades-repository";
import { podeContarComoDirecao } from "@/modules/tipos-atividades/domain/rules/pode-contar-como-direcao";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import { gerarSlug } from "@/shared/domain/rules/gerar-slug";
import type { CategoriaTipoAtividade } from "@/shared/interfaces/http/atividades/atividade";
import type { TipoAtividadeCriadoResponse } from "@/shared/interfaces/http/tipos-atividades/criar-tipo-atividade";

type CriarTipoAtividadeEntrada = {
  nome: string;
  descricao: string;
  categoria: CategoriaTipoAtividade;
  contaComoDirecao: boolean;
  /** Texto do formulário: vazio = sem ordem (vai para o fim da lista do app). */
  ordem: string;
};

/**
 * Cria um tipo de atividade para todas as empresas (cada gestor pode desligá-lo na sua). O
 * identificador vem do nome; nome repetido responde 409 com a mensagem do backend.
 */
class CriarTipoAtividadeService {
  constructor(private readonly tiposAtividadesRepository: ITiposAtividadesRepository) {}

  async execute(entrada: CriarTipoAtividadeEntrada): Promise<TipoAtividadeCriadoResponse> {
    try {
      const nome = entrada.nome.trim();
      const descricao = entrada.descricao.trim();
      return await this.tiposAtividadesRepository.criar({
        slug: gerarSlug(nome),
        nome,
        descricao: descricao === "" ? null : descricao,
        categoria: entrada.categoria,
        // A chave pode ter ficado ligada antes de trocar a categoria no formulário.
        contaComoDirecao: podeContarComoDirecao(entrada.categoria) && entrada.contaComoDirecao,
        ordem: entrada.ordem.trim() === "" ? null : Number(entrada.ordem),
      });
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export type { CriarTipoAtividadeEntrada };
export { CriarTipoAtividadeService };
