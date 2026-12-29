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
import { type PaginacaoDaLista, usePaginacaoDaLista } from "@/shared/presentation/hooks/use-paginacao-da-lista";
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
  paginacao: PaginacaoDaLista;
  onNovoFornecedor: () => void;
  onAbrirFornecedor: (fornecedorId: string) => void;
  onAlternarFornecedor: (fornecedorId: string, ativo: boolean) => void;
};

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
  const paginacao = usePaginacaoDaLista();
  const { onIrParaPagina } = paginacao;
  const [busca, setBusca] = useState("");
  const [buscaAplicada, setBuscaAplicada] = useState("");
  const [situacao, setSituacao] = useState<FiltroSituacao>("todos");

  // A busca vai para a API só depois que o gestor para de digitar; e volta para a primeira página.
  useEffect(() => {
    const espera = setTimeout(() => {
      setBuscaAplicada(busca.trim());
      onIrParaPagina(1);
    }, ESPERA_DA_BUSCA_MS);
    return () => clearTimeout(espera);
  }, [busca, onIrParaPagina]);

  const empresasAtivas = useEmpresasAtivas(isEscolhendoEmpresa);
  // Gestor: sem empresaId (o backend usa a da sessão). Admin: a escolhida.
  const empresaId = isEscolhendoEmpresa ? empresaSelecionada || undefined : undefined;
  const isAguardandoEmpresa = isEscolhendoEmpresa && !empresaSelecionada;

  const { data, isLoading, isPlaceholderData } = useFornecedores(
    {
      pagina: paginacao.pagina,
      limite: paginacao.limite,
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
      onIrParaPagina(1);
    },
    isAguardandoEmpresa,
    busca,
    onBuscar: setBusca,
    situacoes: SITUACOES,
    situacao,
    onFiltrarSituacao: (novaSituacao) => {
      setSituacao(novaSituacao);
      onIrParaPagina(1);
    },
    isLoading: !isAguardandoEmpresa && isLoading,
    itens,
    textoVazio: isFiltrando ? "Nenhum fornecedor encontrado com esses filtros." : "Nenhum fornecedor cadastrado.",
    paginacao: {
      ...paginacao,
      total: data?.total ?? 0,
      totalPaginas: data?.totalPaginas ?? 0,
      nomeDosItens: "fornecedores",
      isTrocandoPagina: isPlaceholderData,
    },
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
