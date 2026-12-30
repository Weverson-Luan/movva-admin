/**
 * IMPORTS
 */
import type { ITiposAtividadesRepository } from "@/modules/tipos-atividades/domain/repositories/tipos-atividades-repository";
import { podeContarComoDirecao } from "@/modules/tipos-atividades/domain/rules/pode-contar-como-direcao";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import { gerarSlug } from "@/shared/domain/rules/gerar-slug";
import type { CategoriaTipoAtividade } from "@/shared/interfaces/http/atividades/atividade";
import type { TipoAtividadeDetalheResponse } from "@/shared/interfaces/http/tipos-atividades/tipo-atividade";

type DadosDoTipoAtividade = {
  nome: string;
  descricao: string;
  categoria: CategoriaTipoAtividade;
  contaComoDirecao: boolean;
  /** Texto do formulário: vazio = sem ordem (vai para o fim da lista do app). */
  ordem: string;
};

type SalvarTipoAtividadeParams = {
  /** null = tipo novo. */
  tipoAtividadeId: string | null;
  dados: DadosDoTipoAtividade;
};

/**
 * Cria ou edita um tipo de atividade, sempre para todas as empresas (cada gestor pode desligá-lo na
 * sua). Na criação, o identificador vem do nome; nome repetido responde 409 com a mensagem do
 * backend. Na edição ele não muda, mesmo com outro nome: o app depende dele.
 */
class SalvarTipoAtividadeService {
  constructor(private readonly tiposAtividadesRepository: ITiposAtividadesRepository) {}

  async execute({ tipoAtividadeId, dados }: SalvarTipoAtividadeParams): Promise<TipoAtividadeDetalheResponse> {
    try {
      const nome = dados.nome.trim();
      const descricao = dados.descricao.trim();
      const campos = {
        nome,
        descricao: descricao === "" ? null : descricao,
        categoria: dados.categoria,
        // A chave pode ter ficado ligada antes de trocar a categoria no formulário.
        contaComoDirecao: podeContarComoDirecao(dados.categoria) && dados.contaComoDirecao,
        ordem: dados.ordem.trim() === "" ? null : Number(dados.ordem),
      };

      return tipoAtividadeId === null
        ? await this.tiposAtividadesRepository.criar({ slug: gerarSlug(nome), ...campos })
        : await this.tiposAtividadesRepository.editar(tipoAtividadeId, campos);
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export type { SalvarTipoAtividadeParams };
export { SalvarTipoAtividadeService };
