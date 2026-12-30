/**
 * IMPORTS
 */
import { useMemo } from "react";
import { generatePath, useNavigate } from "react-router";
import { useMotoristas } from "@/modules/motoristas/presentation/hooks/use-motoristas";
import { useSessionStore } from "@/shared/data/store/session/session-store";
import type { MotoristaResponse, SituacaoMotorista } from "@/shared/interfaces/http/motoristas/motorista";
import { type PaginacaoDaLista, usePaginacaoDaLista } from "@/shared/presentation/hooks/use-paginacao-da-lista";
import { ROUTES } from "@/shared/presentation/routes/routes";
import { formatarDataDoCalendario as formatarData, SEM_VALOR } from "@/shared/utils/datas";

/** Linha da tabela, já formatada para exibir. */
type MotoristaItem = {
  id: string;
  nome: string;
  matricula: string;
  cnh: string;
  admissao: string;
  situacao: SituacaoMotorista;
};

type MotoristasViewModel = {
  titulo: string;
  subtitulo: string;
  isLoading: boolean;
  itens: MotoristaItem[];
  paginacao: PaginacaoDaLista;
  onNovoMotorista: () => void;
  onAbrirMotorista: (motoristaId: string) => void;
};

const toMotoristaItem = (motorista: MotoristaResponse): MotoristaItem => ({
  id: motorista.id,
  nome: motorista.nome,
  matricula: motorista.matricula ?? SEM_VALOR,
  cnh: motorista.cnhCategoria ? `${motorista.cnhCategoria} · vence ${formatarData(motorista.cnhValidade)}` : SEM_VALOR,
  admissao: formatarData(motorista.dataAdmissao),
  situacao: motorista.situacao,
});

const useMotoristasViewModel = (): MotoristasViewModel => {
  const navigate = useNavigate();
  // Gestor (com empresa) vê só os da empresa dele; admin sem empresa vê todos.
  const empresa = useSessionStore((state) => state.usuario?.empresa ?? null);
  const paginacao = usePaginacaoDaLista();

  const { data, isLoading, isPlaceholderData } = useMotoristas({
    pagina: paginacao.pagina,
    limite: paginacao.limite,
    empresaId: empresa?.id,
  });

  const itens = useMemo(() => (data?.itens ?? []).map(toMotoristaItem), [data]);

  return {
    titulo: "Motoristas",
    subtitulo: empresa ? (empresa.nomeFantasia ?? empresa.razaoSocial) : "Todas as empresas",
    isLoading,
    itens,
    paginacao: {
      ...paginacao,
      total: data?.total ?? 0,
      totalPaginas: data?.totalPaginas ?? 0,
      nomeDosItens: "motoristas",
      isTrocandoPagina: isPlaceholderData,
    },
    onNovoMotorista: () => navigate(ROUTES.novoMotorista),
    onAbrirMotorista: (motoristaId) => navigate(generatePath(ROUTES.detalheMotorista, { id: motoristaId })),
  };
};

/**
 * EXPORTS
 */
export type { MotoristaItem, MotoristasViewModel };
export { useMotoristasViewModel };
