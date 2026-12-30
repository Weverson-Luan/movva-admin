/**
 * IMPORTS
 */
import { useMemo } from "react";
import { generatePath, useNavigate, useSearchParams } from "react-router";
import { useEmpresasAtivas } from "@/modules/empresas/presentation/hooks/use-empresas-ativas";
import { nomeDaFeatureFlag } from "@/modules/feature-flags/domain/rules/nome-da-feature-flag";
import { useDefinirFeatureFlagDaEmpresa } from "@/modules/feature-flags/presentation/hooks/use-definir-feature-flag-da-empresa";
import { useFeatureFlagsDaEmpresa } from "@/modules/feature-flags/presentation/hooks/use-feature-flags-da-empresa";
import { useSessionStore } from "@/shared/data/store/session/session-store";
import type { FeatureFlagDaEmpresaResponse } from "@/shared/interfaces/http/feature-flags/feature-flag-da-empresa";
import type { PaginacaoDaLista } from "@/shared/presentation/hooks/use-paginacao-da-lista";
import { usePaginacaoLocal } from "@/shared/presentation/hooks/use-paginacao-local";
import { PARAMETRO_EMPRESA } from "@/shared/presentation/routes/parametro-empresa";
import { ROUTES } from "@/shared/presentation/routes/routes";

/** Opção do seletor de empresa (só para o admin). */
type OpcaoEmpresa = {
  value: string;
  label: string;
};

/** Linha da lista, já pronta para exibir. */
type FeatureFlagItem = {
  id: string;
  nome: string;
  /** Aparece abaixo do nome; null quando o nome já é a própria chave. */
  chave: string | null;
  descricao: string | null;
  /** Criada pela empresa no painel (não é do sistema). */
  isDaEmpresa: boolean;
  isAtivaNaEmpresa: boolean;
  /** Esta funcionalidade está sendo alterada agora. */
  isAlterando: boolean;
};

type FeatureFlagsViewModel = {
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
  itens: FeatureFlagItem[];
  paginacao: PaginacaoDaLista;
  onAlternarFeatureFlag: (featureFlagId: string, ativo: boolean) => void;
  /** Abre os motoristas, para ligar ou desligar um a um. */
  onAbrirMotoristas: (featureFlagId: string) => void;
  /** Só para as criadas pela empresa (`isDaEmpresa`). */
  onEditar: (featureFlagId: string) => void;
  onNovaFuncionalidade: () => void;
};

const toFeatureFlagItem = (featureFlag: FeatureFlagDaEmpresaResponse, alterandoId: string | null): FeatureFlagItem => ({
  id: featureFlag.id,
  nome: nomeDaFeatureFlag(featureFlag),
  chave: featureFlag.nome ? featureFlag.chave : null,
  descricao: featureFlag.descricao,
  isDaEmpresa: featureFlag.empresaId !== null,
  isAtivaNaEmpresa: featureFlag.ativoNaEmpresa,
  isAlterando: featureFlag.id === alterandoId,
});

const useFeatureFlagsViewModel = (): FeatureFlagsViewModel => {
  const navigate = useNavigate();
  // Gestor (com empresa) gerencia a própria; admin sem empresa escolhe qual.
  const empresaDaSessao = useSessionStore((state) => state.usuario?.empresa ?? null);
  const isEscolhendoEmpresa = empresaDaSessao === null;
  // Na URL: a empresa continua escolhida ao voltar dos motoristas.
  const [searchParams, setSearchParams] = useSearchParams();
  const empresaSelecionada = searchParams.get(PARAMETRO_EMPRESA) ?? "";

  const empresasAtivas = useEmpresasAtivas(isEscolhendoEmpresa);
  // Gestor: sem empresaId (o backend usa a da sessão). Admin: a escolhida.
  const empresaId = isEscolhendoEmpresa ? empresaSelecionada || undefined : undefined;
  const isAguardandoEmpresa = isEscolhendoEmpresa && !empresaSelecionada;

  const featureFlags = useFeatureFlagsDaEmpresa(empresaId, !isAguardandoEmpresa);
  const definirFeatureFlag = useDefinirFeatureFlagDaEmpresa(empresaId);
  const alterandoId = definirFeatureFlag.isPending ? (definirFeatureFlag.variables?.featureFlagId ?? null) : null;

  const empresas = useMemo<OpcaoEmpresa[]>(
    () =>
      (empresasAtivas.data ?? []).map((empresa) => ({
        value: empresa.id,
        label: empresa.nomeFantasia ?? empresa.razaoSocial,
      })),
    [empresasAtivas.data],
  );

  const todosOsItens = useMemo(
    () => (featureFlags.data ?? []).map((featureFlag) => toFeatureFlagItem(featureFlag, alterandoId)),
    [featureFlags.data, alterandoId],
  );

  const { itens, paginacao } = usePaginacaoLocal(todosOsItens, "funcionalidades");

  // Leva a empresa escolhida pelo admin para a próxima tela.
  const buscaDaEmpresa = empresaId ? new URLSearchParams({ [PARAMETRO_EMPRESA]: empresaId }).toString() : "";

  const nomeDaEmpresaSelecionada = empresas.find((empresa) => empresa.value === empresaSelecionada)?.label;

  return {
    titulo: "Funcionalidades",
    subtitulo: empresaDaSessao
      ? (empresaDaSessao.nomeFantasia ?? empresaDaSessao.razaoSocial)
      : (nomeDaEmpresaSelecionada ?? "Escolha a empresa"),
    ajuda:
      "Ligue ou desligue o que os motoristas da empresa veem no app. A mudança aparece assim que o app sincronizar.",
    isEscolhendoEmpresa,
    empresas,
    isCarregandoEmpresas: empresasAtivas.isLoading,
    empresaSelecionada,
    onSelecionarEmpresa: (id) => setSearchParams(id ? { [PARAMETRO_EMPRESA]: id } : {}, { replace: true }),
    isAguardandoEmpresa,
    isLoading: !isAguardandoEmpresa && featureFlags.isLoading,
    itens,
    paginacao,
    onAlternarFeatureFlag: (featureFlagId, ativo) => definirFeatureFlag.mutate({ featureFlagId, ativo, empresaId }),
    onAbrirMotoristas: (featureFlagId) =>
      navigate({
        pathname: generatePath(ROUTES.motoristasDaFuncionalidade, { id: featureFlagId }),
        search: buscaDaEmpresa,
      }),
    onEditar: (featureFlagId) =>
      navigate({
        pathname: generatePath(ROUTES.editarFuncionalidade, { id: featureFlagId }),
        search: buscaDaEmpresa,
      }),
    onNovaFuncionalidade: () => navigate({ pathname: ROUTES.novaFuncionalidade, search: buscaDaEmpresa }),
  };
};

/**
 * EXPORTS
 */
export type { FeatureFlagItem, FeatureFlagsViewModel, OpcaoEmpresa };
export { useFeatureFlagsViewModel };
