/**
 * IMPORTS
 */
import { useMemo, useState } from "react";
import { generatePath, useNavigate } from "react-router";
import { useEmpresasAtivas } from "@/modules/empresas/presentation/hooks/use-empresas-ativas";
import { useViagens } from "@/modules/viagens/presentation/hooks/use-viagens";
import {
  type AndamentoViagem,
  descreverTrajeto,
  EM_ANDAMENTO_POR_FILTRO,
  FILTROS_ANDAMENTO,
  type FiltroAndamento,
  type OpcaoSelecao,
} from "@/modules/viagens/presentation/view-model/opcoes-viagem";
import { useSessionStore } from "@/shared/data/store/session/session-store";
import type { ViagemResponse } from "@/shared/interfaces/http/viagens/viagem";
import { type PaginacaoDaLista, usePaginacaoDaLista } from "@/shared/presentation/hooks/use-paginacao-da-lista";
import { ROUTES } from "@/shared/presentation/routes/routes";
import { formatarDataHora, SEM_VALOR } from "@/shared/utils/datas";

/** Linha da lista, já pronta para exibir. */
type ViagemItem = {
  id: string;
  motorista: string;
  placa: string;
  manifesto: string;
  trajeto: string;
  inicio: string;
  andamento: AndamentoViagem;
};

type ViagensViewModel = {
  titulo: string;
  subtitulo: string;
  /** Admin (sem empresa na sessão) escolhe a empresa; gestor não vê o seletor. */
  isEscolhendoEmpresa: boolean;
  empresas: OpcaoSelecao[];
  isCarregandoEmpresas: boolean;
  empresaSelecionada: string;
  onSelecionarEmpresa: (empresaId: string) => void;
  /** Admin ainda sem empresa escolhida: nada a listar. */
  isAguardandoEmpresa: boolean;
  filtros: OpcaoSelecao[];
  filtro: FiltroAndamento;
  onFiltrar: (filtro: FiltroAndamento) => void;
  isLoading: boolean;
  itens: ViagemItem[];
  textoVazio: string;
  paginacao: PaginacaoDaLista;
  onNovaViagem: () => void;
  onAbrirViagem: (viagemId: string) => void;
};

const toViagemItem = (viagem: ViagemResponse): ViagemItem => ({
  id: viagem.id,
  motorista: viagem.nomeMotorista,
  placa: viagem.placaVeiculo,
  manifesto: viagem.codigoManifesto ?? SEM_VALOR,
  trajeto: descreverTrajeto(viagem),
  inicio: formatarDataHora(viagem.inicioEm),
  andamento: viagem.emAndamento ? "em-andamento" : "encerrada",
});

const useViagensViewModel = (): ViagensViewModel => {
  const navigate = useNavigate();
  // Gestor (com empresa) vê a própria; admin sem empresa escolhe qual.
  const empresaDaSessao = useSessionStore((state) => state.usuario?.empresa ?? null);
  const isEscolhendoEmpresa = empresaDaSessao === null;
  const [empresaSelecionada, setEmpresaSelecionada] = useState("");
  const [filtro, setFiltro] = useState<FiltroAndamento>("todas");
  const paginacao = usePaginacaoDaLista();
  const { onIrParaPagina } = paginacao;

  const empresasAtivas = useEmpresasAtivas(isEscolhendoEmpresa);
  const empresaId = isEscolhendoEmpresa ? empresaSelecionada || undefined : undefined;
  const isAguardandoEmpresa = isEscolhendoEmpresa && !empresaSelecionada;

  const { data, isLoading, isPlaceholderData } = useViagens(
    {
      pagina: paginacao.pagina,
      limite: paginacao.limite,
      empresaId,
      emAndamento: EM_ANDAMENTO_POR_FILTRO[filtro],
    },
    !isAguardandoEmpresa,
  );

  const empresas = useMemo<OpcaoSelecao[]>(
    () =>
      (empresasAtivas.data ?? []).map((empresa) => ({
        value: empresa.id,
        label: empresa.nomeFantasia ?? empresa.razaoSocial,
      })),
    [empresasAtivas.data],
  );
  const itens = useMemo(() => (data?.itens ?? []).map(toViagemItem), [data]);
  const nomeDaEmpresaSelecionada = empresas.find((empresa) => empresa.value === empresaSelecionada)?.label;

  return {
    titulo: "Viagens",
    subtitulo: empresaDaSessao
      ? (empresaDaSessao.nomeFantasia ?? empresaDaSessao.razaoSocial)
      : (nomeDaEmpresaSelecionada ?? "Escolha a empresa"),
    isEscolhendoEmpresa,
    empresas,
    isCarregandoEmpresas: empresasAtivas.isLoading,
    empresaSelecionada,
    onSelecionarEmpresa: (id) => {
      setEmpresaSelecionada(id);
      onIrParaPagina(1);
    },
    isAguardandoEmpresa,
    filtros: FILTROS_ANDAMENTO,
    filtro,
    onFiltrar: (novoFiltro) => {
      setFiltro(novoFiltro);
      onIrParaPagina(1);
    },
    isLoading: !isAguardandoEmpresa && isLoading,
    itens,
    textoVazio: filtro === "todas" ? "Nenhuma viagem cadastrada." : "Nenhuma viagem com esse filtro.",
    paginacao: {
      ...paginacao,
      total: data?.total ?? 0,
      totalPaginas: data?.totalPaginas ?? 0,
      nomeDosItens: "viagens",
      isTrocandoPagina: isPlaceholderData,
    },
    // O admin leva a empresa já escolhida para o formulário.
    onNovaViagem: () =>
      navigate(empresaId ? `${ROUTES.novaViagem}?${new URLSearchParams({ empresaId }).toString()}` : ROUTES.novaViagem),
    onAbrirViagem: (viagemId) => navigate(generatePath(ROUTES.detalheViagem, { id: viagemId })),
  };
};

/**
 * EXPORTS
 */
export type { ViagemItem, ViagensViewModel };
export { useViagensViewModel };
