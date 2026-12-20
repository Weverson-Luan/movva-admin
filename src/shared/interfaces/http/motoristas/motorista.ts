/**
 * IMPORTS
 */

/** Situação do motorista na empresa (enum `SituacaoMotorista`). */
type SituacaoMotorista = "ativo" | "afastado" | "ferias" | "desligado";

/** Categorias de CNH aceitas para motorista (enum `CategoriaCnh`). */
type CategoriaCnh = "C" | "D" | "E";

/** Motorista como a API devolve (contrato `Motorista`). Datas sem horário: AAAA-MM-DD. */
type MotoristaResponse = {
  id: string;
  usuarioId: string;
  empresaId: string;
  nome: string;
  matricula: string | null;
  cnhNumero: string | null;
  cnhCategoria: CategoriaCnh | null;
  cnhValidade: string | null;
  dataAdmissao: string | null;
  situacao: SituacaoMotorista;
  criadoEm: string;
  atualizadoEm: string;
};

/** Veículo do vínculo aberto do motorista (contrato `VeiculoAtualDoMotorista`). */
type VeiculoAtualDoMotoristaResponse = {
  id: string;
  /** Somente letras e números, sem máscara (ex.: ABC1D23). */
  placa: string;
  marca: string | null;
  modelo: string | null;
  /** Início do vínculo (ISO). */
  vinculadoDesde: string;
};

/**
 * Resposta de GET /motoristas/:id/detalhes, PUT /motoristas/:id/foto e PATCH /motoristas/:id/cadastro
 * (contrato `MotoristaDetalhes`):
 * o motorista, o login e o contato do usuário, a foto, a empresa e o veículo atual.
 */
type MotoristaDetalhesResponse = MotoristaResponse & {
  usuario: string;
  email: string | null;
  /** Somente os 11 dígitos, sem máscara. */
  cpf: string | null;
  /** Somente dígitos, sem máscara. */
  telefone: string | null;
  /** URL da foto de perfil; null quando não tem. */
  foto: string | null;
  /** Login ativo (inativo não entra no app). */
  ativo: boolean;
  ultimoLoginEm: string | null;
  empresa: { id: string; razaoSocial: string; nomeFantasia: string | null };
  veiculoAtual: VeiculoAtualDoMotoristaResponse | null;
};

/** Corpo de PUT /motoristas/:id/foto (multipart, parte `foto`). */
type AtualizarFotoMotoristaRequest = {
  motoristaId: string;
  foto: Blob;
};

/** Query de GET /motoristas. */
type ListarMotoristasRequest = {
  pagina: number;
  limite: number;
  empresaId?: string;
  situacao?: SituacaoMotorista;
};

/** Resposta de GET /motoristas (contrato `MotoristasPaginados`). */
type MotoristasPaginadosResponse = {
  itens: MotoristaResponse[];
  total: number;
  pagina: number;
  limite: number;
  totalPaginas: number;
};

/**
 * Corpo de POST /motoristas/cadastro: o login (perfil motorista) e os dados de motorista,
 * gravados juntos. `cpf`, `telefone` e `cnhNumero` sem máscara; datas AAAA-MM-DD.
 */
type CadastrarMotoristaRequest = {
  nome: string;
  usuario: string;
  senha: string;
  email?: string | null;
  cpf?: string | null;
  telefone?: string | null;
  empresaId: string;
  matricula?: string | null;
  cnhNumero?: string | null;
  cnhCategoria?: CategoriaCnh | null;
  cnhValidade?: string | null;
  dataAdmissao?: string | null;
};

/**
 * Corpo de PATCH /motoristas/:id/cadastro: nome e contato do usuário e os dados de motorista,
 * gravados juntos. Só o que for enviado muda; `null` limpa o opcional. Login, senha e empresa
 * não mudam por aqui. `cpf`, `telefone` e `cnhNumero` sem máscara; datas AAAA-MM-DD.
 */
type EditarCadastroMotoristaRequest = {
  motoristaId: string;
  dados: {
    nome?: string;
    email?: string | null;
    cpf?: string | null;
    telefone?: string | null;
    matricula?: string | null;
    cnhNumero?: string | null;
    cnhCategoria?: CategoriaCnh | null;
    cnhValidade?: string | null;
    dataAdmissao?: string | null;
    situacao?: SituacaoMotorista;
  };
};

/**
 * EXPORTS
 */
export type {
  AtualizarFotoMotoristaRequest,
  CadastrarMotoristaRequest,
  CategoriaCnh,
  EditarCadastroMotoristaRequest,
  ListarMotoristasRequest,
  MotoristaDetalhesResponse,
  MotoristaResponse,
  MotoristasPaginadosResponse,
  SituacaoMotorista,
  VeiculoAtualDoMotoristaResponse,
};
