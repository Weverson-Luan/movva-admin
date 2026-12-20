/**
 * IMPORTS
 */
import { useState } from "react";
import { useAvaliarManutencao } from "@/modules/motoristas/presentation/hooks/use-avaliar-manutencao";
import {
  useAbastecimentosDoMotorista,
  useAssinaturasDoMotorista,
  useAtividadesDoMotorista,
  useManutencoesDoMotorista,
} from "@/modules/motoristas/presentation/hooks/use-historico-motorista";
import type { PaginaResponse } from "@/shared/interfaces/http/api-response";
import type { ManutencaoResponse, SituacaoManutencao } from "@/shared/interfaces/http/manutencoes/manutencao";
import { type Coordenadas, montarLocalizacao } from "@/shared/utils/coordenadas";
import {
  formatarDataDoCalendario,
  formatarDataHora,
  formatarDuracao,
  minutosEntre,
  SEM_VALOR,
} from "@/shared/utils/datas";
import { formatarLitros, formatarQuilometros, formatarReais } from "@/shared/utils/numeros";

/** Abas do detalhe do motorista; "cadastro" são os cartões com os dados dele e "editar", o formulário. */
type AbaDoMotorista = "cadastro" | "editar" | "atividades" | "assinaturas" | "abastecimentos" | "manutencoes";

/** As abas com lista: tudo menos o cadastro e a edição. */
type AbaDoHistorico = Exclude<AbaDoMotorista, "cadastro" | "editar">;

/** Cor do tema no selo de uma célula. */
type TomDaCelula = "success" | "warning" | "danger" | "info";

/** Botão dentro de uma célula (ex.: Aprovar). */
type AcaoDaCelula = {
  rotulo: string;
  aparencia: "primary" | "danger";
  onClick: () => void;
};

/** Uma célula já formatada: texto, ou selo (com `tom`), ou link (com `href`), ou botões (`acoes`). */
type CelulaHistorico = {
  texto: string;
  tom?: TomDaCelula;
  href?: string;
  /** Texto principal da linha (ex.: o tipo da atividade), em destaque. */
  isPrincipal?: boolean;
  /** Botões no lugar do texto; o `texto` vira o nome acessível do grupo. */
  acoes?: AcaoDaCelula[];
};

type LinhaHistorico = {
  id: string;
  celulas: CelulaHistorico[];
};

/** Rodapé da tabela: onde está, quantos há e como andar entre as páginas. */
type PaginacaoDaTabela = {
  pagina: number;
  totalPaginas: number;
  /** Total de registros, somando todas as páginas. */
  total: number;
  limite: number;
  opcoesDeLimite: number[];
  /** No plural, para "Mostrando 1–20 de 134 atividades". */
  nomeDosItens: string;
  /** A página nova está chegando; a anterior continua na tela. */
  isTrocandoPagina: boolean;
  onIrParaPagina: (pagina: number) => void;
  onTrocarLimite: (limite: number) => void;
};

/** A tabela da aba aberta. */
type TabelaHistorico = {
  titulo: string;
  descricao: string;
  colunas: string[];
  linhas: LinhaHistorico[];
  /** Primeira carga (sem nada para mostrar): o skeleton tem `paginacao.limite` linhas. */
  isLoading: boolean;
  mensagemVazia: string;
  paginacao: PaginacaoDaTabela;
};

/** Diálogo de aprovar/reprovar a manutenção; reprovar pede o motivo. */
type AvaliacaoDaManutencao = {
  aberto: boolean;
  isReprovacao: boolean;
  titulo: string;
  descricao: string;
  textoConfirmar: string;
  motivo: string;
  /** Mostrado depois de tentar reprovar sem motivo. */
  erroMotivo: string | undefined;
  maximoDoMotivo: number;
  isConfirmando: boolean;
  onTrocarMotivo: (motivo: string) => void;
  onConfirmar: () => void;
  onCancelar: () => void;
};

type HistoricoMotoristaViewModel = {
  /** null nas abas "cadastro" e "editar". */
  tabela: TabelaHistorico | null;
  avaliacao: AvaliacaoDaManutencao;
};

/** Manutenção escolhida para avaliar e a decisão (aprovar ou reprovar). */
type DecisaoPendente = {
  manutencao: ManutencaoResponse;
  aprovada: boolean;
};

type UseHistoricoMotoristaParams = {
  motoristaId: string;
  /** Login do motorista: a manutenção é ligada a ele. */
  usuarioId: string | undefined;
  aba: AbaDoMotorista;
  pagina: number;
  limite: number;
  onIrParaPagina: (pagina: number) => void;
  onTrocarLimite: (limite: number) => void;
};

/** Opções de "Por página" no rodapé (o backend aceita até 100). */
const OPCOES_DE_LIMITE = [10, 20, 50, 100];

/** O backend aceita até 500 caracteres no motivo. */
const MAXIMO_DO_MOTIVO = 500;

const SITUACAO_DA_MANUTENCAO: Record<SituacaoManutencao, CelulaHistorico> = {
  aguardando_aprovacao: { texto: "Aguardando aprovação", tom: "warning" },
  reprovada: { texto: "Reprovada", tom: "danger" },
  agendada: { texto: "Agendada", tom: "info" },
  em_andamento: { texto: "Em andamento", tom: "warning" },
  concluida: { texto: "Concluída", tom: "success" },
  cancelada: { texto: "Cancelada", tom: "danger" },
};

const MINUTOS_POR_SEGUNDO = 1 / 60;

const texto = (valor: string | null | undefined): CelulaHistorico => ({ texto: valor || SEM_VALOR });

/** Coordenadas com link para o mapa; N/A quando o aparelho não mandou a localização. */
const localizacao = (coordenadas: Coordenadas): CelulaHistorico => montarLocalizacao(coordenadas) ?? texto(null);

const useHistoricoMotoristaViewModel = ({
  motoristaId,
  usuarioId,
  aba,
  pagina,
  limite,
  onIrParaPagina,
  onTrocarLimite,
}: UseHistoricoMotoristaParams): HistoricoMotoristaViewModel => {
  const paginacao = { pagina, limite };
  const atividades = useAtividadesDoMotorista(motoristaId, paginacao, aba === "atividades");
  const assinaturas = useAssinaturasDoMotorista(motoristaId, paginacao, aba === "assinaturas");
  const abastecimentos = useAbastecimentosDoMotorista(motoristaId, paginacao, aba === "abastecimentos");
  const manutencoes = useManutencoesDoMotorista(motoristaId, usuarioId, paginacao, aba === "manutencoes");
  const avaliarManutencao = useAvaliarManutencao(motoristaId);
  const [decisao, setDecisao] = useState<DecisaoPendente | null>(null);
  const [motivo, setMotivo] = useState("");
  const [erroMotivo, setErroMotivo] = useState<string | undefined>();

  const abrirDecisao = (manutencao: ManutencaoResponse, aprovada: boolean) => {
    setMotivo("");
    setErroMotivo(undefined);
    setDecisao({ manutencao, aprovada });
  };

  const onCancelarAvaliacao = () => setDecisao(null);

  const onConfirmarAvaliacao = () => {
    if (!decisao) return;
    if (!decisao.aprovada && !motivo.trim()) {
      setErroMotivo("Informe o motivo da reprovação.");
      return;
    }
    avaliarManutencao.mutate(
      { manutencaoId: decisao.manutencao.id, aprovada: decisao.aprovada, motivoReprovacao: motivo },
      { onSettled: () => setDecisao(null) },
    );
  };

  /** Pendente: botões; reprovada: o motivo; aprovada: selo; nunca avaliada (agendada pelo gestor): N/A. */
  const celulaDaAprovacao = (manutencao: ManutencaoResponse): CelulaHistorico => {
    if (manutencao.situacao === "aguardando_aprovacao") {
      return {
        texto: "Avaliar manutenção",
        acoes: [
          { rotulo: "Aprovar", aparencia: "primary", onClick: () => abrirDecisao(manutencao, true) },
          { rotulo: "Reprovar", aparencia: "danger", onClick: () => abrirDecisao(manutencao, false) },
        ],
      };
    }
    if (manutencao.situacao === "reprovada") return texto(manutencao.motivoReprovacao);
    if (manutencao.avaliadaEm) return { texto: "Aprovada", tom: "success" };
    return texto(null);
  };

  const nomeDaManutencao = decisao
    ? `${decisao.manutencao.nomeTipoManutencao} · ${decisao.manutencao.placaVeiculo}`
    : "";
  const avaliacao: AvaliacaoDaManutencao = {
    aberto: decisao !== null,
    isReprovacao: decisao?.aprovada === false,
    titulo: decisao?.aprovada === false ? "Reprovar manutenção?" : "Aprovar manutenção?",
    descricao:
      decisao?.aprovada === false
        ? `${nomeDaManutencao}. O motorista verá o motivo. A decisão não pode ser desfeita.`
        : `${nomeDaManutencao}. A manutenção segue para em andamento. A decisão não pode ser desfeita.`,
    textoConfirmar: decisao?.aprovada === false ? "Reprovar" : "Aprovar",
    motivo,
    erroMotivo,
    maximoDoMotivo: MAXIMO_DO_MOTIVO,
    isConfirmando: avaliarManutencao.isPending,
    onTrocarMotivo: (novoMotivo) => {
      setMotivo(novoMotivo);
      if (erroMotivo && novoMotivo.trim()) setErroMotivo(undefined);
    },
    onConfirmar: onConfirmarAvaliacao,
    onCancelar: onCancelarAvaliacao,
  };

  // Antes da primeira resposta, o rodapé mostra a página pedida e nenhum total.
  const montarPaginacao = (
    resposta: PaginaResponse<unknown> | undefined,
    isPlaceholderData: boolean,
    nomeDosItens: string,
  ): PaginacaoDaTabela => ({
    pagina,
    totalPaginas: resposta?.totalPaginas ?? 0,
    total: resposta?.total ?? 0,
    limite,
    opcoesDeLimite: OPCOES_DE_LIMITE,
    nomeDosItens,
    isTrocandoPagina: isPlaceholderData,
    onIrParaPagina,
    onTrocarLimite,
  });

  const montarTabela = (abaDoHistorico: AbaDoHistorico): TabelaHistorico => {
    switch (abaDoHistorico) {
      case "atividades":
        return {
          titulo: "Atividades",
          descricao: "Da mais recente para a mais antiga, com início, fim, duração e onde foi marcada.",
          colunas: ["Atividade", "Início", "Fim", "Duração", "Local início", "Local fim"],
          isLoading: atividades.isLoading,
          paginacao: montarPaginacao(atividades.data, atividades.isPlaceholderData, "atividades"),
          mensagemVazia: "Nenhuma atividade registrada ainda.",
          linhas: (atividades.data?.itens ?? []).map((atividade) => ({
            id: atividade.id,
            celulas: [
              { texto: atividade.tipoAtividade?.nome ?? "Atividade", isPrincipal: true },
              texto(formatarDataHora(atividade.inicioEm)),
              atividade.fimEm ? texto(formatarDataHora(atividade.fimEm)) : { texto: "Em andamento", tom: "info" },
              texto(formatarDuracao(minutosEntre(atividade.inicioEm, atividade.fimEm))),
              localizacao({ latitude: atividade.latitudeInicio, longitude: atividade.longitudeInicio }),
              localizacao({ latitude: atividade.latitudeFim, longitude: atividade.longitudeFim }),
            ],
          })),
        };
      case "assinaturas":
        return {
          titulo: "Assinaturas",
          descricao: "Da mais recente para a mais antiga; a reaberta pelo motorista não aparece.",
          colunas: ["Jornada", "Assinada em", "Resposta", "Trabalhado", "Observação", "Documento"],
          isLoading: assinaturas.isLoading,
          paginacao: montarPaginacao(assinaturas.data, assinaturas.isPlaceholderData, "assinaturas"),
          mensagemVazia: "Nenhuma jornada assinada ainda.",
          linhas: (assinaturas.data?.itens ?? []).map((assinatura) => {
            const { segundosTrabalhados } = assinatura.jornada;
            return {
              id: assinatura.id,
              celulas: [
                { texto: formatarDataDoCalendario(assinatura.dataReferencia), isPrincipal: true },
                texto(formatarDataHora(assinatura.assinadoEm)),
                assinatura.concorda ? { texto: "Concordou", tom: "success" } : { texto: "Contestou", tom: "danger" },
                texto(
                  segundosTrabalhados === null
                    ? null
                    : formatarDuracao(Math.floor(segundosTrabalhados * MINUTOS_POR_SEGUNDO)),
                ),
                texto(assinatura.observacao),
                { texto: "Ver PDF", href: assinatura.documentoUrl },
              ],
            };
          }),
        };
      case "abastecimentos":
        return {
          titulo: "Abastecimentos",
          descricao: "Do mais recente para o mais antigo.",
          colunas: ["Data", "Posto", "Combustível", "Litros", "Valor", "Placa", "Odômetro"],
          isLoading: abastecimentos.isLoading,
          paginacao: montarPaginacao(abastecimentos.data, abastecimentos.isPlaceholderData, "abastecimentos"),
          mensagemVazia: "Nenhum abastecimento registrado ainda.",
          linhas: (abastecimentos.data?.itens ?? []).map((abastecimento) => ({
            id: abastecimento.id,
            celulas: [
              { texto: formatarDataHora(abastecimento.abastecidoEm), isPrincipal: true },
              texto(abastecimento.nomePosto),
              texto(abastecimento.nomeCombustivel),
              texto(`${formatarLitros(abastecimento.litros)}${abastecimento.tanqueCheio ? " · cheio" : ""}`),
              texto(formatarReais(abastecimento.valorTotal)),
              texto(abastecimento.placaVeiculo),
              texto(abastecimento.odometro === null ? null : formatarQuilometros(abastecimento.odometro)),
            ],
          })),
        };
      case "manutencoes":
        return {
          titulo: "Manutenções",
          descricao: "Lançadas pelo motorista, da mais recente para a mais antiga. Aprove ou reprove as pendentes.",
          colunas: ["Lançada em", "Tipo", "Placa", "Situação", "Fornecedor", "Valor", "Aprovação"],
          isLoading: manutencoes.isLoading,
          paginacao: montarPaginacao(manutencoes.data, manutencoes.isPlaceholderData, "manutenções"),
          mensagemVazia: "Nenhuma manutenção lançada pelo motorista ainda.",
          linhas: (manutencoes.data?.itens ?? []).map((manutencao) => ({
            id: manutencao.id,
            celulas: [
              { texto: formatarDataHora(manutencao.criadoEm), isPrincipal: true },
              texto(manutencao.nomeTipoManutencao),
              texto(manutencao.placaVeiculo),
              SITUACAO_DA_MANUTENCAO[manutencao.situacao],
              texto(manutencao.nomeFornecedor),
              texto(manutencao.valorTotal === null ? null : formatarReais(manutencao.valorTotal)),
              celulaDaAprovacao(manutencao),
            ],
          })),
        };
    }
  };

  return { tabela: aba === "cadastro" || aba === "editar" ? null : montarTabela(aba), avaliacao };
};

/**
 * EXPORTS
 */
export type {
  AbaDoMotorista,
  AcaoDaCelula,
  AvaliacaoDaManutencao,
  CelulaHistorico,
  HistoricoMotoristaViewModel,
  LinhaHistorico,
  PaginacaoDaTabela,
  TabelaHistorico,
  TomDaCelula,
};
export { useHistoricoMotoristaViewModel };
