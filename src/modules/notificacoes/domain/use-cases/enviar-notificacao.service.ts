/**
 * IMPORTS
 */
import type { INotificacoesRepository } from "@/modules/notificacoes/domain/repositories/notificacoes-repository";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type {
  EnviarNotificacaoRequest,
  NotificacaoEnviadaResponse,
} from "@/shared/interfaces/http/notificacoes/notificacao";

type AnexoParaEnviar = {
  arquivo: File;
  /** null = o navegador não leu, ou não é vídeo nem áudio. */
  duracaoEmSegundos: number | null;
};

type EnviarNotificacaoParams = Omit<EnviarNotificacaoRequest["notificacao"], "anexos"> & {
  anexos: AnexoParaEnviar[];
};

/** Envia a notificação; o motorista vê cada anexo com o nome do arquivo. */
class EnviarNotificacaoService {
  constructor(private readonly notificacoesRepository: INotificacoesRepository) {}

  async execute({ anexos, ...notificacao }: EnviarNotificacaoParams): Promise<NotificacaoEnviadaResponse> {
    try {
      return await this.notificacoesRepository.enviar({
        notificacao: {
          ...notificacao,
          titulo: notificacao.titulo.trim(),
          mensagem: notificacao.mensagem.trim(),
          motoristaIds: notificacao.paraTodos ? [] : notificacao.motoristaIds,
          anexos: anexos.map(({ arquivo, duracaoEmSegundos }) => ({ nome: arquivo.name, duracaoEmSegundos })),
        },
        arquivos: anexos.map(({ arquivo }) => arquivo),
      });
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }
}

/**
 * EXPORTS
 */
export type { AnexoParaEnviar, EnviarNotificacaoParams };
export { EnviarNotificacaoService };
