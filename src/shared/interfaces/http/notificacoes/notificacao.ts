/**
 * IMPORTS
 */

/** Assunto da notificação (enum `TipoNotificacao`): o app escolhe o ícone por ele. */
type TipoNotificacao = "aviso" | "jornada" | "viagem" | "documento";

/** Tipo do arquivo (enum `TipoAnexoNotificacao`): o app escolhe o player por ele. */
type TipoAnexoNotificacao = "imagem" | "video" | "audio" | "pdf";

type NotificacaoAnexoResponse = {
  id: string;
  tipo: TipoAnexoNotificacao;
  nome: string;
  url: string;
  tipoConteudo: string;
  tamanhoEmBytes: number | null;
  duracaoEmSegundos: number | null;
};

/** Notificação de um motorista (contrato `NotificacaoDaEmpresa`). Datas em ISO. */
type NotificacaoDaEmpresaResponse = {
  id: string;
  tipo: TipoNotificacao;
  titulo: string;
  mensagem: string;
  lida: boolean;
  lidaEm: string | null;
  exigeReconhecimentoFacial: boolean;
  cienciaConfirmada: boolean;
  cienciaEm: string | null;
  anexos: NotificacaoAnexoResponse[];
  criadoEm: string;
  motoristaId: string;
  nomeMotorista: string;
};

/** Detalhe da notificação (contrato `NotificacaoDetalhada`): a da lista, com a foto da ciência. */
type NotificacaoDetalhadaResponse = NotificacaoDaEmpresaResponse & {
  /** Foto do reconhecimento facial da ciência. null = não exigida ou ainda pendente. */
  fotoCienciaUrl: string | null;
};

/** Query de GET /notificacoes. `empresaId` só para o admin sem empresa. */
type ListarNotificacoesRequest = {
  pagina: number;
  limite: number;
  empresaId?: string;
};

/** Corpo de POST /notificacoes (multipart): o JSON em `notificacao` e os arquivos em `arquivos`. */
type EnviarNotificacaoRequest = {
  notificacao: {
    empresaId?: string;
    tipo: TipoNotificacao;
    titulo: string;
    mensagem: string;
    exigeReconhecimentoFacial: boolean;
    /** Todos os motoristas ativos da empresa; `false` exige `motoristaIds`. */
    paraTodos: boolean;
    motoristaIds: string[];
    /** Um por arquivo, na mesma ordem. */
    anexos: { nome: string; duracaoEmSegundos: number | null }[];
  };
  arquivos: File[];
};

/** Motorista ativo que não tem a notificação (contrato `MotoristaForaDoEnvio`). */
type MotoristaForaDoEnvioResponse = {
  motoristaId: string;
  nome: string;
  matricula: string | null;
};

/** GET /notificacoes/:id/motoristas-fora-do-envio: todos de uma vez, sem paginação. */
type MotoristasForaDoEnvioResponse = {
  itens: MotoristaForaDoEnvioResponse[];
};

/** Corpo de POST /notificacoes/:id/reenvio: texto e anexos são os da original. */
type ReenviarNotificacaoRequest = {
  motoristaIds: string[];
};

type NotificacaoEnviadaResponse = {
  totalMotoristas: number;
};

/**
 * EXPORTS
 */
export type {
  EnviarNotificacaoRequest,
  ListarNotificacoesRequest,
  MotoristaForaDoEnvioResponse,
  MotoristasForaDoEnvioResponse,
  NotificacaoAnexoResponse,
  NotificacaoDaEmpresaResponse,
  NotificacaoDetalhadaResponse,
  NotificacaoEnviadaResponse,
  ReenviarNotificacaoRequest,
  TipoAnexoNotificacao,
  TipoNotificacao,
};
