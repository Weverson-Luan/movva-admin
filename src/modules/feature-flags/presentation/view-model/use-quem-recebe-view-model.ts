/**
 * IMPORTS
 */
import { useMemo, useState } from "react";
import { motoristaRecebe, valorDoVinculo } from "@/modules/feature-flags/domain/rules/vinculo-do-motorista";
import { useDefinirFeatureFlagDoMotorista } from "@/modules/feature-flags/presentation/hooks/use-definir-feature-flag-do-motorista";
import { useMotoristasDaFeatureFlag } from "@/modules/feature-flags/presentation/hooks/use-motoristas-da-feature-flag";
import type { MotoristaSelecionavelItem } from "@/modules/feature-flags/presentation/view-model/use-nova-feature-flag-view-model";
import { filtrarMotoristas } from "@/shared/domain/rules/filtrar-motoristas";
import type { PaginacaoDaLista } from "@/shared/presentation/hooks/use-paginacao-da-lista";
import { usePaginacaoLocal } from "@/shared/presentation/hooks/use-paginacao-local";
import { SEM_VALOR } from "@/shared/utils/datas";
import { showSuccessToast } from "@/shared/utils/toast";

type QuemRecebeViewModel = {
  /** Ex.: "2 de 10 motoristas recebem. Cada mudança é salva na hora." */
  resumo: string;
  isLoading: boolean;
  busca: string;
  onBuscar: (busca: string) => void;
  /** Só os da página atual. */
  motoristas: MotoristaSelecionavelItem[];
  textoVazio: string;
  paginacao: PaginacaoDaLista;
  /** Vincula ou desvincula o motorista, já salvando. */
  onAlternarMotorista: (usuarioId: string, isVinculado: boolean) => void;
};

/** Motoristas de uma funcionalidade já criada: vincular e desvincular um a um. */
const useQuemRecebeViewModel = (
  featureFlagId: string,
  empresaId: string | undefined,
  enabled: boolean,
): QuemRecebeViewModel => {
  const [busca, setBusca] = useState("");
  const { data, isLoading } = useMotoristasDaFeatureFlag(featureFlagId, empresaId, enabled);
  const definirNoMotorista = useDefinirFeatureFlagDoMotorista();
  const alterandoId = definirNoMotorista.isPending ? (definirNoMotorista.variables?.usuarioId ?? null) : null;
  const isAtivaNaEmpresa = data?.featureFlag.ativoNaEmpresa ?? false;

  const encontrados = useMemo<MotoristaSelecionavelItem[]>(
    () =>
      filtrarMotoristas(data?.motoristas ?? [], busca).map((motorista) => ({
        usuarioId: motorista.usuarioId,
        nome: motorista.nome,
        matricula: motorista.matricula ?? SEM_VALOR,
        isEscolhido: motoristaRecebe(motorista.ativoDoMotorista, isAtivaNaEmpresa),
        isAlterando: motorista.usuarioId === alterandoId,
      })),
    [data, busca, isAtivaNaEmpresa, alterandoId],
  );
  const { itens, paginacao } = usePaginacaoLocal(encontrados, "motoristas");

  const todos = data?.motoristas ?? [];
  const totalQueRecebe = todos.filter((motorista) =>
    motoristaRecebe(motorista.ativoDoMotorista, isAtivaNaEmpresa),
  ).length;

  return {
    resumo: `${totalQueRecebe} de ${todos.length} motoristas recebem. Cada mudança é salva na hora.`,
    isLoading: enabled && isLoading,
    busca,
    onBuscar: (novaBusca) => {
      setBusca(novaBusca);
      paginacao.onIrParaPagina(1);
    },
    motoristas: itens,
    textoVazio: busca.trim() ? "Nenhum motorista encontrado." : "Nenhum motorista nesta empresa.",
    paginacao,
    onAlternarMotorista: (usuarioId, isVinculado) => {
      const nome = todos.find((motorista) => motorista.usuarioId === usuarioId)?.nome ?? "Motorista";
      definirNoMotorista.mutate(
        { featureFlagId, usuarioId, ativo: valorDoVinculo(isVinculado, isAtivaNaEmpresa) },
        { onSuccess: () => showSuccessToast(`${nome} ${isVinculado ? "vinculado" : "desvinculado"}.`) },
      );
    },
  };
};

/**
 * EXPORTS
 */
export type { QuemRecebeViewModel };
export { useQuemRecebeViewModel };
