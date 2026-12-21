/**
 * IMPORTS
 */
import type { IEnderecosRepository } from "@/modules/enderecos/domain/repositories/enderecos-repository";
import type { CriarEnderecoRequest } from "@/shared/interfaces/http/enderecos/endereco";

/** Endereço como o formulário entrega (CEP com máscara; campo vazio = sem valor). */
type EnderecoDoFormularioEntrada = {
  cep: string;
  rua: string;
  numero: string;
  complemento: string;
  bairro: string;
  cidade: string;
  uf: string;
};

const digitos = (valor: string) => valor.replace(/\D/g, "");

const temEndereco = (endereco: EnderecoDoFormularioEntrada) =>
  Object.values(endereco).some((valor) => valor.trim() !== "");

const toEnderecoRequest = (endereco: EnderecoDoFormularioEntrada): CriarEnderecoRequest => ({
  cep: digitos(endereco.cep),
  rua: endereco.rua.trim(),
  numero: endereco.numero.trim(),
  complemento: endereco.complemento.trim() === "" ? null : endereco.complemento.trim(),
  bairro: endereco.bairro.trim(),
  cidade: endereco.cidade.trim(),
  uf: endereco.uf.trim().toUpperCase(),
});

/**
 * Salva o endereço de um cadastro (posto, fornecedor) e devolve o id que ele passa a ter. O
 * endereço é um cadastro à parte: com a seção preenchida, edita o que o cadastro já tem ou cria um
 * novo; com a seção vazia, o cadastro fica sem endereço (null). Não trata erro: quem chama trata.
 */
const salvarEnderecoVinculado = async (
  enderecosRepository: IEnderecosRepository,
  endereco: EnderecoDoFormularioEntrada,
  enderecoIdAtual: string | null,
): Promise<string | null> => {
  if (!temEndereco(endereco)) return null;
  const dados = toEnderecoRequest(endereco);
  if (enderecoIdAtual) {
    await enderecosRepository.editar(enderecoIdAtual, dados);
    return enderecoIdAtual;
  }
  const criado = await enderecosRepository.criar(dados);
  return criado.id;
};

/**
 * EXPORTS
 */
export type { EnderecoDoFormularioEntrada };
export { salvarEnderecoVinculado };
