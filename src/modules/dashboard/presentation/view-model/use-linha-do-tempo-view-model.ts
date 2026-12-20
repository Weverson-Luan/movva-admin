/**
 * IMPORTS
 */
import { useMemo, useState } from "react";
import { INTERVALO_ATUALIZACAO_MS, useLinhaDoTempo } from "@/modules/dashboard/presentation/hooks/use-linha-do-tempo";
import { useSessionStore } from "@/shared/data/store/session/session-store";
import type {
  AcaoLinhaDoTempo,
  EventoLinhaDoTempoResponse,
  SituacaoManutencao,
  ViagemDoEventoResponse,
} from "@/shared/interfaces/http/dashboard/linha-do-tempo";
import { formatarDataDoCalendario, formatarDuracao, minutosEntre } from "@/shared/utils/datas";
import { obterIniciais } from "@/shared/utils/iniciais";
import { formatarLitros, formatarReais } from "@/shared/utils/numeros";

/** A ação na tela: a assinatura que discorda vira "contestou", com destaque próprio. */
type AcaoNaLinhaDoTempo = AcaoLinhaDoTempo | "contestouJornada";

/** Filtro da linha do tempo: um assunto por vez ("todos" = sem filtro). */
type AssuntoDoFiltro = "todos" | "atividade" | "abastecimento" | "manutencao" | "viagem" | "entrega" | "assinatura";

/** Início, fim e duração de uma atividade, como no app. */
type PeriodoDaAtividadeItem = {
  /** "20/12/2026 09:30" */
  inicio: string;
  /** "20/12/2026 11:00" ou "Em andamento". */
  fim: string;
  /** "1h 30min"; em andamento, conta até agora. */
  duracao: string;
  emAndamento: boolean;
};

/** Um evento já formatado para exibir. */
type EventoLinhaDoTempoItem = {
  id: string;
  acao: AcaoNaLinhaDoTempo;
  autor: string;
  autorFoto: string | null;
  autorIniciais: string;
  /** O que a pessoa fez, depois do nome: "iniciou Direção". */
  descricao: string;
  detalhe: string | null;
  /** Só na atividade: início, fim e duração reais. */
  periodo: PeriodoDaAtividadeItem | null;
  /** "agora", "há 5 min", "há 2 h" ou "18/12, 14:30"; na atividade, sempre a data e hora reais. */
  horario: string;
  /** Data e hora completas, para o title. */
  horarioCompleto: string;
};

type LinhaDoTempoViewModel = {
  /** Só os eventos do assunto escolhido, entre os já carregados. */
  eventos: EventoLinhaDoTempoItem[];
  filtro: AssuntoDoFiltro;
  onFiltrar: (assunto: AssuntoDoFiltro) => void;
  isLoading: boolean;
  temMaisEventos: boolean;
  isCarregandoMais: boolean;
  descricaoAtualizacao: string;
  onCarregarMais: () => void;
};

const MILISSEGUNDOS_POR_MINUTO = 60_000;
const MINUTOS_POR_HORA = 60;
const HORAS_POR_DIA = 24;

const diaHoraCurto = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
});
const diaHoraCompleto = new Intl.DateTimeFormat("pt-BR", { dateStyle: "full", timeStyle: "short" });
const dataHoraDaAtividade = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

/** "20/12/2026 09:30", igual ao app (sem a vírgula do Intl). */
const formatarDataHoraDaAtividade = (instante: string) =>
  dataHoraDaAtividade.format(new Date(instante)).replace(",", "");

/** Atividade em andamento conta até `agora` (anda junto com o polling). */
const montarPeriodo = (inicioEm: string, fimEm: string | null, agora: number): PeriodoDaAtividadeItem => {
  return {
    inicio: formatarDataHoraDaAtividade(inicioEm),
    fim: fimEm ? formatarDataHoraDaAtividade(fimEm) : "Em andamento",
    duracao: formatarDuracao(minutosEntre(inicioEm, fimEm, agora)),
    emAndamento: fimEm === null,
  };
};

/** Viagem iniciada e encerrada são o mesmo assunto; contestação é uma assinatura. */
const ASSUNTO_POR_ACAO: Record<AcaoNaLinhaDoTempo, Exclude<AssuntoDoFiltro, "todos">> = {
  iniciouAtividade: "atividade",
  registrouAbastecimento: "abastecimento",
  lancouManutencao: "manutencao",
  iniciouViagem: "viagem",
  encerrouViagem: "viagem",
  registrouEntrega: "entrega",
  assinouJornada: "assinatura",
  contestouJornada: "assinatura",
};

const SITUACAO_MANUTENCAO: Record<SituacaoManutencao, string> = {
  aguardando_aprovacao: "Aguardando aprovação",
  agendada: "Agendada",
  em_andamento: "Em andamento",
  concluida: "Concluída",
  cancelada: "Cancelada",
  reprovada: "Reprovada",
};

/** Relógio adiantado no aparelho (fato "no futuro") também conta como "agora". */
const formatarHorario = (ocorridoEm: string, agora: number) => {
  const minutos = Math.floor((agora - Date.parse(ocorridoEm)) / MILISSEGUNDOS_POR_MINUTO);
  if (minutos < 1) return "agora";
  if (minutos < MINUTOS_POR_HORA) return `há ${minutos} min`;
  const horas = Math.floor(minutos / MINUTOS_POR_HORA);
  if (horas < HORAS_POR_DIA) return `há ${horas} h`;
  return diaHoraCurto.format(new Date(ocorridoEm));
};

const juntarDetalhes = (partes: (string | null | undefined)[]) => partes.filter(Boolean).join(" · ") || null;

const nomearViagem = ({ codigoManifesto }: ViagemDoEventoResponse) =>
  codigoManifesto ? `a viagem ${codigoManifesto}` : "uma viagem";

const descreverRota = ({ origem, destino }: ViagemDoEventoResponse) =>
  origem && destino ? `${origem} → ${destino}` : (origem ?? destino);

/** Ação, frase e detalhe de cada evento, conforme o que aconteceu. */
const descreverEvento = (
  evento: EventoLinhaDoTempoResponse,
  agora: number,
): Pick<EventoLinhaDoTempoItem, "acao" | "descricao" | "detalhe"> &
  Partial<Pick<EventoLinhaDoTempoItem, "periodo" | "horario">> => {
  switch (evento.acao) {
    case "iniciouAtividade":
      return {
        acao: evento.acao,
        descricao: `iniciou ${evento.tipoAtividade}`,
        detalhe: null,
        periodo: montarPeriodo(evento.ocorridoEm, evento.fimEm, agora),
        horario: diaHoraCurto.format(new Date(evento.ocorridoEm)),
      };
    case "registrouAbastecimento":
      return {
        acao: evento.acao,
        descricao: "registrou um abastecimento",
        detalhe: juntarDetalhes([
          `${formatarLitros(evento.litros)} de ${evento.combustivel}`,
          formatarReais(evento.valorTotal),
          evento.posto,
          evento.placa,
        ]),
      };
    case "assinouJornada": {
      const jornada = `a jornada de ${formatarDataDoCalendario(evento.dataReferencia)}`;
      return evento.concorda
        ? { acao: "assinouJornada", descricao: `assinou ${jornada}`, detalhe: null }
        : { acao: "contestouJornada", descricao: `contestou ${jornada}`, detalhe: evento.observacao };
    }
    case "lancouManutencao":
      return {
        acao: evento.acao,
        descricao: `pediu manutenção: ${evento.tipoManutencao}`,
        detalhe: juntarDetalhes([evento.placa, SITUACAO_MANUTENCAO[evento.situacao], evento.descricao]),
      };
    case "iniciouViagem":
      return {
        acao: evento.acao,
        descricao: `iniciou ${nomearViagem(evento.viagem)}`,
        detalhe: juntarDetalhes([descreverRota(evento.viagem), evento.viagem.placa]),
      };
    case "encerrouViagem":
      return {
        acao: evento.acao,
        descricao: `encerrou ${nomearViagem(evento.viagem)}`,
        detalhe: juntarDetalhes([descreverRota(evento.viagem), evento.viagem.placa]),
      };
    case "registrouEntrega":
      return {
        acao: evento.acao,
        descricao: `entregou em ${evento.cliente}`,
        detalhe: juntarDetalhes([
          `Parada ${evento.ordem}`,
          evento.viagem.codigoManifesto ? `Viagem ${evento.viagem.codigoManifesto}` : null,
        ]),
      };
  }
};

const useLinhaDoTempoViewModel = (): LinhaDoTempoViewModel => {
  // Gestor (com empresa) vê só a empresa dele; admin sem empresa vê todas.
  const empresaId = useSessionStore((state) => state.usuario?.empresa?.id);
  const { data, dataUpdatedAt, isLoading, hasNextPage, isFetchingNextPage, fetchNextPage } = useLinhaDoTempo(empresaId);
  const [filtro, setFiltro] = useState<AssuntoDoFiltro>("todos");

  // `dataUpdatedAt` muda a cada polling: o "há X min" e a duração em andamento andam juntos.
  const eventos = useMemo<EventoLinhaDoTempoItem[]>(() => {
    const porId = new Map<string, EventoLinhaDoTempoItem>();
    for (const evento of data?.pages.flatMap((pagina) => pagina.eventos) ?? []) {
      // Um evento novo empurra os outros entre as páginas: o id evita repetir.
      if (porId.has(evento.id)) continue;
      porId.set(evento.id, {
        id: evento.id,
        autor: evento.registradoPor.nome,
        autorFoto: evento.registradoPor.foto,
        autorIniciais: obterIniciais(evento.registradoPor.nome),
        horario: formatarHorario(evento.ocorridoEm, dataUpdatedAt),
        horarioCompleto: diaHoraCompleto.format(new Date(evento.ocorridoEm)),
        periodo: null,
        ...descreverEvento(evento, dataUpdatedAt),
      });
    }
    return [...porId.values()];
  }, [data, dataUpdatedAt]);

  // O filtro olha só o que já foi carregado: "Carregar mais" busca eventos mais antigos.
  const eventosDoFiltro = useMemo(
    () => (filtro === "todos" ? eventos : eventos.filter((evento) => ASSUNTO_POR_ACAO[evento.acao] === filtro)),
    [eventos, filtro],
  );

  return {
    eventos: eventosDoFiltro,
    filtro,
    onFiltrar: setFiltro,
    isLoading,
    temMaisEventos: hasNextPage,
    isCarregandoMais: isFetchingNextPage,
    descricaoAtualizacao: `Atualiza a cada ${INTERVALO_ATUALIZACAO_MS / MILISSEGUNDOS_POR_MINUTO} min`,
    onCarregarMais: () => {
      void fetchNextPage();
    },
  };
};

/**
 * EXPORTS
 */
export type {
  AcaoNaLinhaDoTempo,
  AssuntoDoFiltro,
  EventoLinhaDoTempoItem,
  LinhaDoTempoViewModel,
  PeriodoDaAtividadeItem,
};
export { useLinhaDoTempoViewModel };
