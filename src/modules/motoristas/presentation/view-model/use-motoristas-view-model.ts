/**
 * IMPORTS
 */
import { useMemo, useState } from "react";
import { generatePath, useNavigate } from "react-router";
import { useMotoristas } from "@/modules/motoristas/presentation/hooks/use-motoristas";
import { useSessionStore } from "@/shared/data/store/session/session-store";
import type { MotoristaResponse, SituacaoMotorista } from "@/shared/interfaces/http/motoristas/motorista";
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
  resumoPaginacao: string;
  podeVoltar: boolean;
  podeAvancar: boolean;
  onPaginaAnterior: () => void;
  onProximaPagina: () => void;
  onNovoMotorista: () => void;
  onAbrirMotorista: (motoristaId: string) => void;
};

const MOTORISTAS_POR_PAGINA = 20;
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
  const [pagina, setPagina] = useState(1);

  const { data, isLoading } = useMotoristas({
    pagina,
    limite: MOTORISTAS_POR_PAGINA,
    empresaId: empresa?.id,
  });

  const itens = useMemo(() => (data?.itens ?? []).map(toMotoristaItem), [data]);
  const totalPaginas = data?.totalPaginas ?? 0;
  const total = data?.total ?? 0;

  return {
    titulo: "Motoristas",
    subtitulo: empresa ? (empresa.nomeFantasia ?? empresa.razaoSocial) : "Todas as empresas",
    isLoading,
    itens,
    resumoPaginacao:
      total === 0
        ? "Nenhum motorista"
        : `${total} motorista${total === 1 ? "" : "s"} · página ${pagina} de ${Math.max(totalPaginas, 1)}`,
    podeVoltar: pagina > 1,
    podeAvancar: pagina < totalPaginas,
    onPaginaAnterior: () => setPagina((atual) => Math.max(1, atual - 1)),
    onProximaPagina: () => setPagina((atual) => atual + 1),
    onNovoMotorista: () => navigate(ROUTES.novoMotorista),
    onAbrirMotorista: (motoristaId) => navigate(generatePath(ROUTES.detalheMotorista, { id: motoristaId })),
  };
};

/**
 * EXPORTS
 */
export type { MotoristaItem, MotoristasViewModel };
export { useMotoristasViewModel };
