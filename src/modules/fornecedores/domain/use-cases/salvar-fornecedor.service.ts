/**
 * IMPORTS
 */
import type { IEnderecosRepository } from "@/modules/enderecos/domain/repositories/enderecos-repository";
import {
  type EnderecoDoFormularioEntrada,
  salvarEnderecoVinculado,
} from "@/modules/enderecos/domain/use-cases/salvar-endereco-vinculado";
import type { IFornecedoresRepository } from "@/modules/fornecedores/domain/repositories/fornecedores-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { FornecedorResponse, TipoFornecedor } from "@/shared/interfaces/http/fornecedores/fornecedor";

/** O que o formulário entrega (CNPJ, telefone e CEP com máscara; campo vazio = sem valor). */
type SalvarFornecedorEntrada = {
  /** Vazio = sem ramo. */
  tipo: TipoFornecedor | "";
  nomeFantasia: string;
  razaoSocial: string;
  cnpj: string;
  telefone: string;
  email: string;
  /** Seção de endereço inteira vazia = fornecedor sem endereço. */
  endereco: EnderecoDoFormularioEntrada;
};

type SalvarFornecedorParams = {
  /** null = fornecedor novo. */
  fornecedorId: string | null;
  /** Endereço que o fornecedor já tem (na edição); null = ainda sem endereço. */
  enderecoIdAtual: string | null;
  /** Só o admin (sem empresa na sessão) informa, e só na criação; o gestor usa a própria. */
  empresaId?: string;
  dados: SalvarFornecedorEntrada;
};

const digitos = (valor: string) => valor.replace(/\D/g, "");
const textoOuNull = (valor: string) => (valor.trim() === "" ? null : valor.trim());

/**
 * Cria ou edita o fornecedor com o endereço no mesmo passo (o endereço é um cadastro à parte).
 * CNPJ, telefone e CEP vão sem máscara; campo vazio vai como null (na edição, limpa o campo).
 */
class SalvarFornecedorService {
  constructor(
    private readonly fornecedoresRepository: IFornecedoresRepository,
    private readonly enderecosRepository: IEnderecosRepository,
  ) {}

  async execute({
    fornecedorId,
    enderecoIdAtual,
    empresaId,
    dados,
  }: SalvarFornecedorParams): Promise<FornecedorResponse> {
    try {
      const enderecoId = await salvarEnderecoVinculado(this.enderecosRepository, dados.endereco, enderecoIdAtual);
      const fornecedor = {
        tipo: dados.tipo === "" ? null : dados.tipo,
        nomeFantasia: textoOuNull(dados.nomeFantasia),
        razaoSocial: textoOuNull(dados.razaoSocial),
        cnpj: textoOuNull(digitos(dados.cnpj)),
        telefone: textoOuNull(digitos(dados.telefone)),
        email: textoOuNull(dados.email),
        enderecoId,
      };
      if (fornecedorId) {
        return await this.fornecedoresRepository.editar(fornecedorId, fornecedor);
      }
      return await this.fornecedoresRepository.criar(empresaId ? { ...fornecedor, empresaId } : fornecedor);
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export type { SalvarFornecedorEntrada, SalvarFornecedorParams };
export { SalvarFornecedorService };
