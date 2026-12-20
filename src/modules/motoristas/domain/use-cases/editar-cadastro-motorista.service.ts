/**
 * IMPORTS
 */
import type { IMotoristasRepository } from "@/modules/motoristas/domain/repositories/motoristas-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type {
  CategoriaCnh,
  MotoristaDetalhesResponse,
  SituacaoMotorista,
} from "@/shared/interfaces/http/motoristas/motorista";

/** O que o formulário de edição entrega: tudo texto, opcionais vazios como "" e documentos com máscara. */
type EditarCadastroMotoristaEntrada = {
  nome: string;
  email: string;
  cpf: string;
  telefone: string;
  matricula: string;
  cnhNumero: string;
  cnhCategoria: CategoriaCnh | "";
  cnhValidade: string;
  dataAdmissao: string;
  situacao: SituacaoMotorista;
};

/** Texto vazio vira null (o backend limpa o campo); o resto vai aparado. */
const opcional = (valor: string): string | null => {
  const aparado = valor.trim();
  return aparado === "" ? null : aparado;
};

/** CPF, telefone e CNH vão só com os dígitos, como o backend pede. */
const somenteDigitos = (valor: string): string | null => opcional(valor.replace(/\D/g, ""));

class EditarCadastroMotoristaService {
  constructor(private readonly motoristasRepository: IMotoristasRepository) {}

  // O formulário mostra todos os campos: manda todos, e o que foi apagado vira null.
  async execute(motoristaId: string, entrada: EditarCadastroMotoristaEntrada): Promise<MotoristaDetalhesResponse> {
    try {
      return await this.motoristasRepository.editarCadastro({
        motoristaId,
        dados: {
          nome: entrada.nome.trim(),
          email: opcional(entrada.email),
          cpf: somenteDigitos(entrada.cpf),
          telefone: somenteDigitos(entrada.telefone),
          matricula: opcional(entrada.matricula),
          cnhNumero: somenteDigitos(entrada.cnhNumero),
          cnhCategoria: entrada.cnhCategoria === "" ? null : entrada.cnhCategoria,
          cnhValidade: opcional(entrada.cnhValidade),
          dataAdmissao: opcional(entrada.dataAdmissao),
          situacao: entrada.situacao,
        },
      });
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export type { EditarCadastroMotoristaEntrada };
export { EditarCadastroMotoristaService };
