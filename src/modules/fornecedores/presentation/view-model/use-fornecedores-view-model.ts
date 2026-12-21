/**
 * IMPORTS
 */
import { useEffect, useMemo, useState } from "react";
import { generatePath, useNavigate } from "react-router";
import { useEmpresasAtivas } from "@/modules/empresas/presentation/hooks/use-empresas-ativas";
import { useDefinirFornecedorAtivo } from "@/modules/fornecedores/presentation/hooks/use-definir-fornecedor-ativo";
import { useFornecedores } from "@/modules/fornecedores/presentation/hooks/use-fornecedores";
import {
  ATIVO_POR_SITUACAO,
  type FiltroSituacao,
  type OpcaoSelecao,
  RAMO_LABEL,
  SITUACOES,
} from "@/modules/fornecedores/presentation/view-model/opcoes-fornecedor";
import { useSessionStore } from "@/shared/data/store/session/session-store";
import type { FornecedorResponse } from "@/shared/interfaces/http/fornecedores/fornecedor";
import { ROUTES } from "@/shared/presentation/routes/routes";
import { SEM_VALOR } from "@/shared/utils/datas";
import { formatarCnpj } from "@/shared/utils/mascaras";

/** Linha da lista, já pronta para exibir. */
type FornecedorItem = {
  id: string;
  /** Nome fantasia, ou a razão social. */
  nome: string;
  /** "Oficina", "Borracharia"..., ou o vazio padrão. */
  ramo: string;
  /** CNPJ com máscara, ou o vazio padrão. */
  cnpj: string;
  /** "Betim/MG", ou o vazio padrão. */
  local: string;
  isAtivo: boolean;
  /** Este fornecedor está sendo alterado agora. */
  isAlterando: boolean;
};

type FornecedoresViewModel = {
  titulo: string;
  subtitulo: string;
  ajuda: string;
  /** Admin (sem empresa na sessão) escolhe a empresa; gestor não vê o seletor. */
  isEscolhendoEmpresa: boolean;
  empresas: OpcaoSelecao[];
  isCarregandoEmpresas: boolean;
  empresaSelecionada: string;
  onSelecionarEmpresa: (empresaId: string) => void;
  /** Admin ainda sem empresa escolhida: nada a listar. */
  isAguardandoEmpresa: boolean;
  busca: string;
  onBuscar: (busca: string) => void;
  situacoes: OpcaoSelecao[];
  situacao: FiltroSituacao;
  onFiltrarSituacao: (situacao: FiltroSituacao) => void;
  isLoading: boolean;
  itens: FornecedorItem[];
  textoVazio: string;
  resumoPaginacao: string;
  podeVoltar: boolean;
  podeAvancar: boolean;
  onPaginaAnterior: () => void;
  onProximaPagina: () => void;
  onNovoFornecedor: () => void;
  onAbrirFornecedor: (fornecedorId: string) => void;
  onAlternarFornecedor: (fornecedorId: string, ativo: boolean) => void;
};

const FORNECEDORES_POR_PAGINA = 20;
/** Espera depois da última tecla antes de buscar. */
const ESPERA_DA_BUSCA_MS = 300;

const toFornecedorItem = (fornecedor: FornecedorResponse, alterandoId: string | null): FornecedorItem => ({
  id: fornecedor.id,
  nome: fornecedor.nomeFantasia ?? fornecedor.razaoSocial ?? SEM_VALOR,
  ramo: fornecedor.tipo ? RAMO_LABEL[fornecedor.tipo] : SEM_VALOR,
  cnpj: fornecedor.cnpj ? formatarCnpj(fornecedor.cnpj) : SEM_VALOR,
  local: fornecedor.endereco ? `${fornecedor.endereco.cidade}/${fornecedor.endereco.uf}` : SEM_VALOR,
  isAtivo: fornecedor.ativo,
  isAlterando: fornecedor.id === alterandoId,
});

const useFornecedoresViewModel = (): FornecedoresViewModel => {
  const navigate = useNavigate();
  // Gestor (com empresa) gerencia a própria; admin sem empresa escolhe qual.
  const empresaDaSessao = useSessionStore((state) => state.usuario?.empresa ?? null);
  const isEscolhendoEmpresa = empresaDaSessao === null;
  const [empresaSelecionada, setEmpresaSelecionada] = useState("");
  const [pagina, setPagina] = useState(1);
  const [busca, setBusca] = useState("");
  const [buscaAplicada, setBuscaAplicada] = useState("");
  const [situacao, setSituacao] = useState<FiltroSituacao>("todos");

  // A busca vai para a API só depois que o gestor para de digitar; e volta para a primeira página.
  useEffect(() => {
    const espera = setTimeout(() => {
      setBuscaAplicada(busca.trim());
      setPagina(1);
    }, ESPERA_DA_BUSCA_MS);
    return () => clearTimeout(espera);
  }, [busca]);

  const empresasAtivas = useEmpresasAtivas(isEscolhendoEmpresa);
  // Gestor: sem empresaId (o backend usa a da sessão). Admin: a escolhida.
  const empresaId = isEscolhendoEmpresa ? empresaSelecionada || undefined : undefined;
  const isAguardandoEmpresa = isEscolhendoEmpresa && !empresaSelecionada;

  const { data, isLoading } = useFornecedores(
    {
      pagina,
      limite: FORNECEDORES_POR_PAGINA,
      empresaId,
      ativo: ATIVO_POR_SITUACAO[situacao],
      busca: buscaAplicada || undefined,
    },
    !isAguardandoEmpresa,
  );
  const definirAtivo = useDefinirFornecedorAtivo();
  const alterandoId = definirAtivo.isPending ? (definirAtivo.variables?.fornecedorId ?? null) : null;

  const empresas = useMemo<OpcaoSelecao[]>(
    () =>
      (empresasAtivas.data ?? []).map((empresa) => ({
        value: empresa.id,
        label: empresa.nomeFantasia ?? empresa.razaoSocial,
      })),
    [empresasAtivas.data],
  );

  const itens = useMemo(
    () => (data?.itens ?? []).map((fornecedor) => toFornecedorItem(fornecedor, alterandoId)),
    [data, alterandoId],
  );
  const totalPaginas = data?.totalPaginas ?? 0;
  const total = data?.total ?? 0;
  const nomeDaEmpresaSelecionada = empresas.find((empresa) => empresa.value === empresaSelecionada)?.label;
  const isFiltrando = buscaAplicada !== "" || situacao !== "todos";

  return {
    titulo: "Fornecedores",
    subtitulo: empresaDaSessao
      ? (empresaDaSessao.nomeFantasia ?? empresaDaSessao.razaoSocial)
      : (nomeDaEmpresaSelecionada ?? "Escolha a empresa"),
    ajuda:
      "Oficinas, autopeças, borracharias e concessionárias. Desativado, o motorista não escolhe mais ao lançar manutenção.",
    isEscolhendoEmpresa,
    empresas,
    isCarregandoEmpresas: empresasAtivas.isLoading,
    empresaSelecionada,
    onSelecionarEmpresa: (id) => {
      setEmpresaSelecionada(id);
      setPagina(1);
    },
    isAguardandoEmpresa,
    busca,
    onBuscar: setBusca,
    situacoes: SITUACOES,
    situacao,
    onFiltrarSituacao: (novaSituacao) => {
      setSituacao(novaSituacao);
      setPagina(1);
    },
    isLoading: !isAguardandoEmpresa && isLoading,
    itens,
    textoVazio: isFiltrando ? "Nenhum fornecedor encontrado com esses filtros." : "Nenhum fornecedor cadastrado.",
    resumoPaginacao:
      total === 0
        ? "Nenhum fornecedor"
        : `${total} fornecedor${total === 1 ? "" : "es"} · página ${pagina} de ${Math.max(totalPaginas, 1)}`,
    podeVoltar: pagina > 1,
    podeAvancar: pagina < totalPaginas,
    onPaginaAnterior: () => setPagina((atual) => Math.max(1, atual - 1)),
    onProximaPagina: () => setPagina((atual) => atual + 1),
    // O admin leva a empresa já escolhida para o formulário.
    onNovoFornecedor: () =>
      navigate(
        empresaId ? `${ROUTES.novoFornecedor}?${new URLSearchParams({ empresaId }).toString()}` : ROUTES.novoFornecedor,
      ),
    onAbrirFornecedor: (fornecedorId) => navigate(generatePath(ROUTES.editarFornecedor, { id: fornecedorId })),
    onAlternarFornecedor: (fornecedorId, ativo) => definirAtivo.mutate({ fornecedorId, ativo }),
  };
};

/**
 * EXPORTS
 */
export type { FornecedoresViewModel, FornecedorItem };
export { useFornecedoresViewModel };
