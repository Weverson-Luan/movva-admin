/**
 * IMPORTS
 */
import { useMemo } from "react";
import { generatePath, useNavigate } from "react-router";
import { useDefinirPostoAtivo } from "@/modules/postos/presentation/hooks/use-definir-posto-ativo";
import { usePostos } from "@/modules/postos/presentation/hooks/use-postos";
import type { PostoResponse } from "@/shared/interfaces/http/postos/posto";
import { type PaginacaoDaLista, usePaginacaoDaLista } from "@/shared/presentation/hooks/use-paginacao-da-lista";
import { ROUTES } from "@/shared/presentation/routes/routes";
import { SEM_VALOR } from "@/shared/utils/datas";

/** Linha da lista, já pronta para exibir. */
type PostoItem = {
  id: string;
  nome: string;
  /** "Petrobras · Rede Graal", ou o vazio padrão. */
  bandeira: string;
  /** "Contagem/MG", ou o vazio padrão. */
  local: string;
  isConveniado: boolean;
  isAtivo: boolean;
  /** Este posto está sendo alterado agora. */
  isAlterando: boolean;
};

type PostosViewModel = {
  titulo: string;
  subtitulo: string;
  isLoading: boolean;
  itens: PostoItem[];
  paginacao: PaginacaoDaLista;
  onNovoPosto: () => void;
  onAbrirPosto: (postoId: string) => void;
  onAlternarPosto: (postoId: string, ativo: boolean) => void;
};

const toPostoItem = (posto: PostoResponse, alterandoId: string | null): PostoItem => ({
  id: posto.id,
  nome: posto.nomeFantasia,
  bandeira: [posto.bandeira, posto.rede].filter(Boolean).join(" · ") || SEM_VALOR,
  local: posto.endereco ? `${posto.endereco.cidade}/${posto.endereco.uf}` : SEM_VALOR,
  isConveniado: posto.conveniado,
  isAtivo: posto.ativo,
  isAlterando: posto.id === alterandoId,
});

const usePostosViewModel = (): PostosViewModel => {
  const navigate = useNavigate();
  const paginacao = usePaginacaoDaLista();
  const { data, isLoading, isPlaceholderData } = usePostos({ pagina: paginacao.pagina, limite: paginacao.limite });
  const definirAtivo = useDefinirPostoAtivo();
  const alterandoId = definirAtivo.isPending ? (definirAtivo.variables?.postoId ?? null) : null;

  const itens = useMemo(() => (data?.itens ?? []).map((posto) => toPostoItem(posto, alterandoId)), [data, alterandoId]);

  return {
    titulo: "Postos",
    subtitulo: "Valem para todas as empresas.",
    isLoading,
    itens,
    paginacao: {
      ...paginacao,
      total: data?.total ?? 0,
      totalPaginas: data?.totalPaginas ?? 0,
      nomeDosItens: "postos",
      isTrocandoPagina: isPlaceholderData,
    },
    onNovoPosto: () => navigate(ROUTES.novoPosto),
    onAbrirPosto: (postoId) => navigate(generatePath(ROUTES.editarPosto, { id: postoId })),
    onAlternarPosto: (postoId, ativo) => definirAtivo.mutate({ postoId, ativo }),
  };
};

/**
 * EXPORTS
 */
export type { PostoItem, PostosViewModel };
export { usePostosViewModel };
