/**
 * IMPORTS
 */
import { useMemo, useState } from "react";
import { useParams, useSearchParams } from "react-router";
import { nomeDaFeatureFlag } from "@/modules/feature-flags/domain/rules/nome-da-feature-flag";
import { useDefinirFeatureFlagDoMotorista } from "@/modules/feature-flags/presentation/hooks/use-definir-feature-flag-do-motorista";
import { useMotoristasDaFeatureFlag } from "@/modules/feature-flags/presentation/hooks/use-motoristas-da-feature-flag";
import { useSessionStore } from "@/shared/data/store/session/session-store";
import { filtrarMotoristas } from "@/shared/domain/rules/filtrar-motoristas";
import type { PaginacaoDaLista } from "@/shared/presentation/hooks/use-paginacao-da-lista";
import { usePaginacaoLocal } from "@/shared/presentation/hooks/use-paginacao-local";
import { PARAMETRO_EMPRESA } from "@/shared/presentation/routes/parametro-empresa";
import { SEM_VALOR } from "@/shared/utils/datas";
import { showSuccessToast } from "@/shared/utils/toast";

/** De onde vem o valor do motorista: da empresa, ou próprio (ligado ou desligado). */
type EscolhaDoMotorista = "empresa" | "ligado" | "desligado";

type OpcaoEscolha = {
  value: EscolhaDoMotorista;
  label: string;
};

/** Linha da lista, já pronta para exibir. */
type MotoristaDaFeatureFlagItem = {
  usuarioId: string;
  nome: string;
  matricula: string;
  escolha: EscolhaDoMotorista;
  /** O que vale no app dele: "Ligada" ou "Desligada". */
  situacaoLabel: string;
  /** Este motorista está sendo alterado agora. */
  isAlterando: boolean;
};

type MotoristasDaFeatureFlagViewModel = {
  titulo: string;
  subtitulo: string;
  ajuda: string;
  /** Admin abriu o endereço sem a empresa: nada a listar. */
  isSemEmpresa: boolean;
  isLoading: boolean;
  busca: string;
  onBuscar: (busca: string) => void;
  escolhas: OpcaoEscolha[];
  /** Só os da página atual. */
  itens: MotoristaDaFeatureFlagItem[];
  textoVazio: string;
  paginacao: PaginacaoDaLista;
  onEscolher: (usuarioId: string, escolha: EscolhaDoMotorista) => void;
};

const ATIVO_POR_ESCOLHA: Record<EscolhaDoMotorista, boolean | null> = {
  empresa: null,
  ligado: true,
  desligado: false,
};

const toEscolha = (ativoDoMotorista: boolean | null): EscolhaDoMotorista => {
  if (ativoDoMotorista === null) return "empresa";
  return ativoDoMotorista ? "ligado" : "desligado";
};

const toSituacaoLabel = (ativo: boolean) => (ativo ? "Ligada" : "Desligada");

const useMotoristasDaFeatureFlagViewModel = (): MotoristasDaFeatureFlagViewModel => {
  const { id: featureFlagId = "" } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const [busca, setBusca] = useState("");

  // Gestor: sem empresaId (o backend usa a da sessão). Admin: a escolhida na lista, que vem na URL.
  const isAdmin = useSessionStore((state) => !state.usuario?.empresa);
  const empresaId = isAdmin ? (searchParams.get(PARAMETRO_EMPRESA) ?? undefined) : undefined;
  const isSemEmpresa = isAdmin && !empresaId;

  const { data, isLoading } = useMotoristasDaFeatureFlag(featureFlagId, empresaId, !isSemEmpresa);
  const definirNoMotorista = useDefinirFeatureFlagDoMotorista();
  const alterandoId = definirNoMotorista.isPending ? (definirNoMotorista.variables?.usuarioId ?? null) : null;
  const isAtivaNaEmpresa = data?.featureFlag.ativoNaEmpresa ?? false;

  const encontrados = useMemo<MotoristaDaFeatureFlagItem[]>(
    () =>
      filtrarMotoristas(data?.motoristas ?? [], busca).map((motorista) => ({
        usuarioId: motorista.usuarioId,
        nome: motorista.nome,
        matricula: motorista.matricula ?? SEM_VALOR,
        escolha: toEscolha(motorista.ativoDoMotorista),
        situacaoLabel: toSituacaoLabel(motorista.ativoDoMotorista ?? isAtivaNaEmpresa),
        isAlterando: motorista.usuarioId === alterandoId,
      })),
    [data, busca, isAtivaNaEmpresa, alterandoId],
  );

  const { itens, paginacao } = usePaginacaoLocal(encontrados, "motoristas");

  return {
    titulo: data ? nomeDaFeatureFlag(data.featureFlag) : "Motoristas",
    subtitulo: data?.featureFlag.descricao ?? "Quem usa a funcionalidade no app.",
    ajuda:
      "Ligue ou desligue só para um motorista: a escolha dele vence a da empresa. A mudança aparece assim que o app sincronizar.",
    isSemEmpresa,
    isLoading: !isSemEmpresa && isLoading,
    busca,
    onBuscar: (novaBusca) => {
      setBusca(novaBusca);
      paginacao.onIrParaPagina(1);
    },
    escolhas: [
      { value: "empresa", label: `Seguir empresa (${toSituacaoLabel(isAtivaNaEmpresa).toLowerCase()})` },
      { value: "ligado", label: "Ligada" },
      { value: "desligado", label: "Desligada" },
    ],
    itens,
    textoVazio: busca.trim() ? "Nenhum motorista encontrado." : "Nenhum motorista nesta empresa.",
    paginacao,
    onEscolher: (usuarioId, escolha) => {
      const nome = encontrados.find((motorista) => motorista.usuarioId === usuarioId)?.nome ?? "Motorista";
      definirNoMotorista.mutate(
        { featureFlagId, usuarioId, ativo: ATIVO_POR_ESCOLHA[escolha] },
        {
          onSuccess: () =>
            showSuccessToast(
              escolha === "empresa"
                ? `${nome} voltou a seguir a empresa.`
                : `${toSituacaoLabel(escolha === "ligado")} para ${nome}.`,
            ),
        },
      );
    },
  };
};

/**
 * EXPORTS
 */
export type { EscolhaDoMotorista, MotoristaDaFeatureFlagItem, MotoristasDaFeatureFlagViewModel, OpcaoEscolha };
export { useMotoristasDaFeatureFlagViewModel };
