/**
 * IMPORTS
 */
import { completarEmail } from "@/modules/empresas/domain/rules/dominio-corporativo";
import type { IMotoristasRepository } from "@/modules/motoristas/domain/repositories/motoristas-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type {
  CadastrarMotoristaRequest,
  CategoriaCnh,
  MotoristaResponse,
} from "@/shared/interfaces/http/motoristas/motorista";

/** O que o formulário entrega: tudo texto, opcionais vazios como "" e documentos com máscara. */
type CadastrarMotoristaEntrada = {
  nome: string;
  usuario: string;
  senha: string;
  /** só a parte antes do @ (completa com `dominioEmail`) ou o e-mail inteiro */
  email: string;
  /** domínio da empresa; "" = sem domínio */
  dominioEmail: string;
  cpf: string;
  telefone: string;
  empresaId: string;
  matricula: string;
  cnhNumero: string;
  cnhCategoria: CategoriaCnh | "";
  cnhValidade: string;
  dataAdmissao: string;
};

/** Texto vazio vira null (o backend grava "sem valor"); o resto vai aparado. */
const opcional = (valor: string): string | null => {
  const aparado = valor.trim();
  return aparado === "" ? null : aparado;
};

/** CPF, telefone e CNH vão só com os dígitos, como o backend pede. */
const somenteDigitos = (valor: string): string | null => opcional(valor.replace(/\D/g, ""));

class CadastrarMotoristaService {
  constructor(private readonly motoristasRepository: IMotoristasRepository) {}

  async execute(entrada: CadastrarMotoristaEntrada): Promise<MotoristaResponse> {
    try {
      const dados: CadastrarMotoristaRequest = {
        nome: entrada.nome.trim(),
        usuario: entrada.usuario.trim().toLowerCase(),
        senha: entrada.senha,
        email: opcional(completarEmail(entrada.email, entrada.dominioEmail || null)),
        cpf: somenteDigitos(entrada.cpf),
        telefone: somenteDigitos(entrada.telefone),
        empresaId: entrada.empresaId,
        matricula: opcional(entrada.matricula),
        cnhNumero: somenteDigitos(entrada.cnhNumero),
        cnhCategoria: entrada.cnhCategoria === "" ? null : entrada.cnhCategoria,
        cnhValidade: opcional(entrada.cnhValidade),
        dataAdmissao: opcional(entrada.dataAdmissao),
      };
      return await this.motoristasRepository.cadastrar(dados);
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export type { CadastrarMotoristaEntrada };
export { CadastrarMotoristaService };
