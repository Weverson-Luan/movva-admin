/**
 * IMPORTS
 */
import type { IEnderecosRepository } from "@/modules/postos/domain/repositories/enderecos-repository";
import type { IPostosRepository } from "@/modules/postos/domain/repositories/postos-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { CriarEnderecoRequest } from "@/shared/interfaces/http/enderecos/endereco";
import type { CriarPostoRequest, PostoResponse } from "@/shared/interfaces/http/postos/posto";

/** Endereço como o formulário entrega (CEP com máscara). */
type EnderecoDoPostoEntrada = {
  cep: string;
  rua: string;
  numero: string;
  complemento: string;
  bairro: string;
  cidade: string;
  uf: string;
};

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
  endereco: EnderecoDoPostoEntrada;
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

const temEndereco = (endereco: EnderecoDoPostoEntrada) => Object.values(endereco).some((valor) => valor.trim() !== "");

const toEnderecoRequest = (endereco: EnderecoDoPostoEntrada): CriarEnderecoRequest => ({
  cep: digitos(endereco.cep),
  rua: endereco.rua.trim(),
  numero: endereco.numero.trim(),
  complemento: textoOuNull(endereco.complemento),
  bairro: endereco.bairro.trim(),
  cidade: endereco.cidade.trim(),
  uf: endereco.uf.trim().toUpperCase(),
});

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
      const enderecoId = await this.salvarEndereco(dados.endereco, enderecoIdAtual);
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

  /** Id do endereço que o posto passa a ter (null = sem endereço). */
  private async salvarEndereco(
    endereco: EnderecoDoPostoEntrada,
    enderecoIdAtual: string | null,
  ): Promise<string | null> {
    if (!temEndereco(endereco)) return null;
    const dados = toEnderecoRequest(endereco);
    if (enderecoIdAtual) {
      await this.enderecosRepository.editar(enderecoIdAtual, dados);
      return enderecoIdAtual;
    }
    const criado = await this.enderecosRepository.criar(dados);
    return criado.id;
  }
}

/**
 * EXPORTS
 */
export type { EnderecoDoPostoEntrada, SalvarPostoEntrada, SalvarPostoParams };
export { SalvarPostoService };
