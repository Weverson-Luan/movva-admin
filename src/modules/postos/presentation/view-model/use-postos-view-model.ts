/**
 * IMPORTS
 */
import { useMemo, useState } from "react";
import { generatePath, useNavigate } from "react-router";
import { useDefinirPostoAtivo } from "@/modules/postos/presentation/hooks/use-definir-posto-ativo";
import { usePostos } from "@/modules/postos/presentation/hooks/use-postos";
import type { PostoResponse } from "@/shared/interfaces/http/postos/posto";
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
  resumoPaginacao: string;
  podeVoltar: boolean;
  podeAvancar: boolean;
  onPaginaAnterior: () => void;
  onProximaPagina: () => void;
  onNovoPosto: () => void;
  onAbrirPosto: (postoId: string) => void;
  onAlternarPosto: (postoId: string, ativo: boolean) => void;
};

const POSTOS_POR_PAGINA = 20;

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
  const [pagina, setPagina] = useState(1);
  const { data, isLoading } = usePostos({ pagina, limite: POSTOS_POR_PAGINA });
  const definirAtivo = useDefinirPostoAtivo();
  const alterandoId = definirAtivo.isPending ? (definirAtivo.variables?.postoId ?? null) : null;

  const itens = useMemo(() => (data?.itens ?? []).map((posto) => toPostoItem(posto, alterandoId)), [data, alterandoId]);
  const totalPaginas = data?.totalPaginas ?? 0;
  const total = data?.total ?? 0;

  return {
    titulo: "Postos",
    subtitulo: "Valem para todas as empresas.",
    isLoading,
    itens,
    resumoPaginacao:
      total === 0
        ? "Nenhum posto"
        : `${total} posto${total === 1 ? "" : "s"} · página ${pagina} de ${Math.max(totalPaginas, 1)}`,
    podeVoltar: pagina > 1,
    podeAvancar: pagina < totalPaginas,
    onPaginaAnterior: () => setPagina((atual) => Math.max(1, atual - 1)),
    onProximaPagina: () => setPagina((atual) => atual + 1),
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
