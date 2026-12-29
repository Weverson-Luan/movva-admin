/**
 * IMPORTS
 */
import { useMemo, useState } from "react";
import { useNavigate } from "react-router";
import { useEmpresasAtivas } from "@/modules/empresas/presentation/hooks/use-empresas-ativas";
import { useDefinirTipoManutencaoDaEmpresa } from "@/modules/tipos-manutencao/presentation/hooks/use-definir-tipo-manutencao-da-empresa";
import { useTiposManutencaoDaEmpresa } from "@/modules/tipos-manutencao/presentation/hooks/use-tipos-manutencao-da-empresa";
import { useSessionStore } from "@/shared/data/store/session/session-store";
import type {
  CategoriaTipoManutencao,
  TipoManutencaoDaEmpresaResponse,
} from "@/shared/interfaces/http/tipos-manutencao/tipo-manutencao-da-empresa";
import type { PaginacaoDaLista } from "@/shared/presentation/hooks/use-paginacao-da-lista";
import { usePaginacaoLocal } from "@/shared/presentation/hooks/use-paginacao-local";
import { ROUTES } from "@/shared/presentation/routes/routes";

/** Opção do seletor de empresa (só para o admin). */
type OpcaoEmpresa = {
  value: string;
  label: string;
};

/** Linha da lista, já pronta para exibir. */
type TipoManutencaoItem = {
  id: string;
  nome: string;
  descricao: string | null;
  categoria: CategoriaTipoManutencao;
  /** Criado pela empresa no painel (não é global). */
  isDaEmpresa: boolean;
  /** O motorista da empresa pode escolher ao lançar manutenção. */
  isAtivoNaEmpresa: boolean;
  /** Desativado para todas as empresas: o gestor não liga. */
  isDesativadoNoSistema: boolean;
  /** Este tipo está sendo alterado agora. */
  isAlterando: boolean;
};

type TiposManutencaoViewModel = {
  titulo: string;
  subtitulo: string;
  ajuda: string;
  /** Admin (sem empresa na sessão) escolhe a empresa; gestor não vê o seletor. */
  isEscolhendoEmpresa: boolean;
  empresas: OpcaoEmpresa[];
  isCarregandoEmpresas: boolean;
  empresaSelecionada: string;
  onSelecionarEmpresa: (empresaId: string) => void;
  /** Admin ainda sem empresa escolhida: nada a listar. */
  isAguardandoEmpresa: boolean;
  isLoading: boolean;
  /** Só os da página atual. */
  itens: TipoManutencaoItem[];
  paginacao: PaginacaoDaLista;
  onAlternarTipo: (tipoManutencaoId: string, ativo: boolean) => void;
  onNovoTipo: () => void;
};

const toTipoManutencaoItem = (
  tipo: TipoManutencaoDaEmpresaResponse,
  alterandoId: string | null,
): TipoManutencaoItem => ({
  id: tipo.id,
  nome: tipo.nome,
  descricao: tipo.descricao,
  categoria: tipo.categoria,
  isDaEmpresa: tipo.empresaId !== null,
  isAtivoNaEmpresa: tipo.ativoNaEmpresa,
  isDesativadoNoSistema: !tipo.ativo,
  isAlterando: tipo.id === alterandoId,
});

const useTiposManutencaoViewModel = (): TiposManutencaoViewModel => {
  const navigate = useNavigate();
  // Gestor (com empresa) gerencia a própria; admin sem empresa escolhe qual.
  const empresaDaSessao = useSessionStore((state) => state.usuario?.empresa ?? null);
  const isEscolhendoEmpresa = empresaDaSessao === null;
  const [empresaSelecionada, setEmpresaSelecionada] = useState("");

  const empresasAtivas = useEmpresasAtivas(isEscolhendoEmpresa);
  // Gestor: sem empresaId (o backend usa a da sessão). Admin: a escolhida.
  const empresaId = isEscolhendoEmpresa ? empresaSelecionada || undefined : undefined;
  const isAguardandoEmpresa = isEscolhendoEmpresa && !empresaSelecionada;

  const tiposManutencao = useTiposManutencaoDaEmpresa(empresaId, !isAguardandoEmpresa);
  const definirTipo = useDefinirTipoManutencaoDaEmpresa(empresaId);
  const alterandoId = definirTipo.isPending ? (definirTipo.variables?.tipoManutencaoId ?? null) : null;

  const empresas = useMemo<OpcaoEmpresa[]>(
    () =>
      (empresasAtivas.data ?? []).map((empresa) => ({
        value: empresa.id,
        label: empresa.nomeFantasia ?? empresa.razaoSocial,
      })),
    [empresasAtivas.data],
  );

  const todosOsItens = useMemo(
    () => (tiposManutencao.data ?? []).map((tipo) => toTipoManutencaoItem(tipo, alterandoId)),
    [tiposManutencao.data, alterandoId],
  );

  const { itens, paginacao } = usePaginacaoLocal(todosOsItens, "tipos de manutenção");

  const nomeDaEmpresaSelecionada = empresas.find((empresa) => empresa.value === empresaSelecionada)?.label;

  return {
    titulo: "Tipos manutenção",
    subtitulo: empresaDaSessao
      ? (empresaDaSessao.nomeFantasia ?? empresaDaSessao.razaoSocial)
      : (nomeDaEmpresaSelecionada ?? "Escolha a empresa"),
    ajuda:
      "Desligado, o tipo deixa de aparecer para o motorista lançar manutenção assim que o app sincronizar. O que já foi lançado continua valendo.",
    isEscolhendoEmpresa,
    empresas,
    isCarregandoEmpresas: empresasAtivas.isLoading,
    empresaSelecionada,
    onSelecionarEmpresa: setEmpresaSelecionada,
    isAguardandoEmpresa,
    isLoading: !isAguardandoEmpresa && tiposManutencao.isLoading,
    itens,
    paginacao,
    onAlternarTipo: (tipoManutencaoId, ativo) => definirTipo.mutate({ tipoManutencaoId, ativo, empresaId }),
    // O admin leva a empresa já escolhida para o formulário.
    onNovoTipo: () =>
      navigate(
        empresaId
          ? `${ROUTES.novoTipoManutencao}?${new URLSearchParams({ empresaId }).toString()}`
          : ROUTES.novoTipoManutencao,
      ),
  };
};

/**
 * EXPORTS
 */
export type { OpcaoEmpresa, TipoManutencaoItem, TiposManutencaoViewModel };
export { useTiposManutencaoViewModel };
