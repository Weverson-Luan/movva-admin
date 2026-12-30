/**
 * IMPORTS
 */
import { useMemo } from "react";
import { useNavigate } from "react-router";
import { useCombustiveis } from "@/modules/combustiveis/presentation/hooks/use-combustiveis";
import { useDefinirCombustivelAtivo } from "@/modules/combustiveis/presentation/hooks/use-definir-combustivel-ativo";
import type { PaginacaoDaLista } from "@/shared/presentation/hooks/use-paginacao-da-lista";
import { usePaginacaoLocal } from "@/shared/presentation/hooks/use-paginacao-local";
import { ROUTES } from "@/shared/presentation/routes/routes";

/** Linha da lista, já pronta para exibir. */
type CombustivelItem = {
  id: string;
  nome: string;
  descricao: string | null;
  /** Ex.: "Medido em L". */
  unidadeLabel: string;
  isAtivo: boolean;
  /** Este combustível está sendo alterado agora. */
  isAlterando: boolean;
};

type CombustiveisViewModel = {
  titulo: string;
  subtitulo: string;
  ajuda: string;
  isLoading: boolean;
  /** Só os da página atual. */
  itens: CombustivelItem[];
  paginacao: PaginacaoDaLista;
  onAlternarCombustivel: (combustivelId: string, ativo: boolean) => void;
  onNovoCombustivel: () => void;
};

const useCombustiveisViewModel = (): CombustiveisViewModel => {
  const navigate = useNavigate();
  const combustiveis = useCombustiveis();
  const definirAtivo = useDefinirCombustivelAtivo();
  const alterandoId = definirAtivo.isPending ? (definirAtivo.variables?.combustivelId ?? null) : null;

  const todosOsItens = useMemo<CombustivelItem[]>(
    () =>
      (combustiveis.data ?? []).map((combustivel) => ({
        id: combustivel.id,
        nome: combustivel.nome,
        descricao: combustivel.descricao,
        unidadeLabel: `Medido em ${combustivel.unidade}`,
        isAtivo: combustivel.ativo,
        isAlterando: combustivel.id === alterandoId,
      })),
    [combustiveis.data, alterandoId],
  );

  const { itens, paginacao } = usePaginacaoLocal(todosOsItens, "combustíveis");

  return {
    titulo: "Combustíveis",
    subtitulo: "Valem para todas as empresas.",
    ajuda:
      "Desativado, o combustível deixa de aparecer para o motorista no abastecimento assim que o app sincronizar. Os abastecimentos já lançados continuam valendo.",
    isLoading: combustiveis.isLoading,
    itens,
    paginacao,
    onAlternarCombustivel: (combustivelId, ativo) => definirAtivo.mutate({ combustivelId, ativo }),
    onNovoCombustivel: () => navigate(ROUTES.novoCombustivel),
  };
};

/**
 * EXPORTS
 */
export type { CombustiveisViewModel, CombustivelItem };
export { useCombustiveisViewModel };
