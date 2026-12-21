/**
 * IMPORTS
 */
import type { IEnderecosRepository } from "@/modules/enderecos/domain/repositories/enderecos-repository";
import {
  type EnderecoDoFormularioEntrada,
  salvarEnderecoVinculado,
} from "@/modules/enderecos/domain/use-cases/salvar-endereco-vinculado";
import type { IPostosRepository } from "@/modules/postos/domain/repositories/postos-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { CriarPostoRequest, PostoResponse } from "@/shared/interfaces/http/postos/posto";

/** O que o formulário entrega (CNPJ, telefone e CEP com máscara; campo vazio = sem valor). */
type SalvarPostoEntrada = {
  nomeFantasia: string;
  razaoSocial: string;
  cnpj: string;
  rede: string;
  bandeira: string;
  telefone: string;
  email: string;
  conveniado: boolean;
  /** Seção de endereço inteira vazia = posto sem endereço. */
  endereco: EnderecoDoFormularioEntrada;
};

type SalvarPostoParams = {
  /** null = posto novo. */
  postoId: string | null;
  /** Endereço que o posto já tem (na edição); null = ainda sem endereço. */
  enderecoIdAtual: string | null;
  dados: SalvarPostoEntrada;
};

const digitos = (valor: string) => valor.replace(/\D/g, "");
const textoOuNull = (valor: string) => (valor.trim() === "" ? null : valor.trim());

/**
 * Cria ou edita o posto com o endereço no mesmo passo. O endereço é um cadastro à parte: com a
 * seção preenchida, edita o que o posto já tem ou cria um novo e o vincula; com a seção vazia,
 * o posto fica sem endereço. CNPJ, telefone e CEP vão sem máscara.
 */
class SalvarPostoService {
  constructor(
    private readonly postosRepository: IPostosRepository,
    private readonly enderecosRepository: IEnderecosRepository,
  ) {}

  async execute({ postoId, enderecoIdAtual, dados }: SalvarPostoParams): Promise<PostoResponse> {
    try {
      const enderecoId = await salvarEnderecoVinculado(this.enderecosRepository, dados.endereco, enderecoIdAtual);
      const posto: CriarPostoRequest = {
        nomeFantasia: dados.nomeFantasia.trim(),
        razaoSocial: textoOuNull(dados.razaoSocial),
        cnpj: textoOuNull(digitos(dados.cnpj)),
        rede: textoOuNull(dados.rede),
        bandeira: textoOuNull(dados.bandeira),
        telefone: textoOuNull(digitos(dados.telefone)),
        email: textoOuNull(dados.email),
        conveniado: dados.conveniado,
        enderecoId,
      };
      return postoId ? await this.postosRepository.editar(postoId, posto) : await this.postosRepository.criar(posto);
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export type { SalvarPostoEntrada, SalvarPostoParams };
export { SalvarPostoService };
