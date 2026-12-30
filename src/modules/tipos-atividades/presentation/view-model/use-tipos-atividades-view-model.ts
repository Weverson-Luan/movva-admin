/**
 * IMPORTS
 */
import { useMemo, useState } from "react";
import { generatePath, useNavigate } from "react-router";
import { useEmpresasAtivas } from "@/modules/empresas/presentation/hooks/use-empresas-ativas";
import { useDefinirTipoAtividadeDaEmpresa } from "@/modules/tipos-atividades/presentation/hooks/use-definir-tipo-atividade-da-empresa";
import { useTiposAtividadesDaEmpresa } from "@/modules/tipos-atividades/presentation/hooks/use-tipos-atividades-da-empresa";
import { useSessionStore } from "@/shared/data/store/session/session-store";
import type { CategoriaTipoAtividade } from "@/shared/interfaces/http/atividades/atividade";
import type { TipoAtividadeDaEmpresaResponse } from "@/shared/interfaces/http/tipos-atividades/tipo-atividade-da-empresa";
import type { PaginacaoDaLista } from "@/shared/presentation/hooks/use-paginacao-da-lista";
import { usePaginacaoLocal } from "@/shared/presentation/hooks/use-paginacao-local";
import { ROUTES } from "@/shared/presentation/routes/routes";

/** Opção do seletor de empresa (só para o admin). */
type OpcaoEmpresa = {
  value: string;
  label: string;
};

/** Linha da lista, já pronta para exibir. */
type TipoAtividadeItem = {
  id: string;
  nome: string;
  /** Identificador estável que o app usa (ex.: `aguardando_carga`). */
  slug: string;
  descricao: string | null;
  categoria: CategoriaTipoAtividade;
  /** O motorista da empresa pode marcar. */
  isAtivoNaEmpresa: boolean;
  /** Desativado para todas as empresas: o gestor não liga. */
  isDesativadoNoSistema: boolean;
  /** Este tipo está sendo alterado agora. */
  isAlterando: boolean;
};

type TiposAtividadesViewModel = {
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
  itens: TipoAtividadeItem[];
  paginacao: PaginacaoDaLista;
  onAbrirTipo: (tipoAtividadeId: string) => void;
  onAlternarTipo: (tipoAtividadeId: string, ativo: boolean) => void;
  /** Cria um tipo novo (vale para todas as empresas). */
  onNovoTipo: () => void;
};

const toTipoAtividadeItem = (tipo: TipoAtividadeDaEmpresaResponse, alterandoId: string | null): TipoAtividadeItem => ({
  id: tipo.id,
  nome: tipo.nome,
  slug: tipo.slug,
  descricao: tipo.descricao,
  categoria: tipo.categoria,
  isAtivoNaEmpresa: tipo.ativoNaEmpresa,
  isDesativadoNoSistema: !tipo.ativo,
  isAlterando: tipo.id === alterandoId,
});

const useTiposAtividadesViewModel = (): TiposAtividadesViewModel => {
  const navigate = useNavigate();
  // Gestor (com empresa) gerencia a própria; admin sem empresa escolhe qual.
  const empresaDaSessao = useSessionStore((state) => state.usuario?.empresa ?? null);
  const isEscolhendoEmpresa = empresaDaSessao === null;
  const [empresaSelecionada, setEmpresaSelecionada] = useState("");

  const empresasAtivas = useEmpresasAtivas(isEscolhendoEmpresa);
  // Gestor: sem empresaId (o backend usa a da sessão). Admin: a escolhida.
  const empresaId = isEscolhendoEmpresa ? empresaSelecionada || undefined : undefined;
  const isAguardandoEmpresa = isEscolhendoEmpresa && !empresaSelecionada;

  const tiposAtividades = useTiposAtividadesDaEmpresa(empresaId, !isAguardandoEmpresa);
  const definirTipo = useDefinirTipoAtividadeDaEmpresa(empresaId);
  const alterandoId = definirTipo.isPending ? (definirTipo.variables?.tipoAtividadeId ?? null) : null;

  const empresas = useMemo<OpcaoEmpresa[]>(
    () =>
      (empresasAtivas.data ?? []).map((empresa) => ({
        value: empresa.id,
        label: empresa.nomeFantasia ?? empresa.razaoSocial,
      })),
    [empresasAtivas.data],
  );

  const todosOsItens = useMemo(
    () => (tiposAtividades.data ?? []).map((tipo) => toTipoAtividadeItem(tipo, alterandoId)),
    [tiposAtividades.data, alterandoId],
  );

  const { itens, paginacao } = usePaginacaoLocal(todosOsItens, "tipos de atividade");

  const nomeDaEmpresaSelecionada = empresas.find((empresa) => empresa.value === empresaSelecionada)?.label;

  return {
    titulo: "Tipos de atividade",
    subtitulo: empresaDaSessao
      ? (empresaDaSessao.nomeFantasia ?? empresaDaSessao.razaoSocial)
      : (nomeDaEmpresaSelecionada ?? "Escolha a empresa"),
    ajuda:
      "Desligada, a atividade deixa de aparecer para o motorista marcar assim que o app sincronizar. O que já foi marcado continua valendo.",
    isEscolhendoEmpresa,
    empresas,
    isCarregandoEmpresas: empresasAtivas.isLoading,
    empresaSelecionada,
    onSelecionarEmpresa: setEmpresaSelecionada,
    isAguardandoEmpresa,
    isLoading: !isAguardandoEmpresa && tiposAtividades.isLoading,
    itens,
    paginacao,
    onAbrirTipo: (tipoAtividadeId) => navigate(generatePath(ROUTES.editarTipoAtividade, { id: tipoAtividadeId })),
    onAlternarTipo: (tipoAtividadeId, ativo) => definirTipo.mutate({ tipoAtividadeId, ativo, empresaId }),
    onNovoTipo: () => navigate(ROUTES.novoTipoAtividade),
  };
};

/**
 * EXPORTS
 */
export type { OpcaoEmpresa, TipoAtividadeItem, TiposAtividadesViewModel };
export { useTiposAtividadesViewModel };
