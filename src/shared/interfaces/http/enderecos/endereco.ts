/**
 * IMPORTS
 */

/** Endereço como a API devolve (contrato `Endereco`); só os campos que o painel usa. */
type EnderecoResponse = {
  id: string;
  /** Somente os 8 dígitos. */
  cep: string;
  rua: string;
  numero: string;
  complemento: string | null;
  bairro: string;
  cidade: string;
  uf: string;
};

/** Corpo de POST /enderecos (contrato `CriarEnderecoEntrada`); `pais` fica no padrão (BR). */
type CriarEnderecoRequest = {
  cep: string;
  rua: string;
  numero: string;
  complemento: string | null;
  bairro: string;
  cidade: string;
  uf: string;
};

/** Corpo de PATCH /enderecos/:id (contrato `EditarEnderecoEntrada`): os mesmos campos. */
type EditarEnderecoRequest = CriarEnderecoRequest;

/**
 * EXPORTS
 */
export type { CriarEnderecoRequest, EditarEnderecoRequest, EnderecoResponse };
