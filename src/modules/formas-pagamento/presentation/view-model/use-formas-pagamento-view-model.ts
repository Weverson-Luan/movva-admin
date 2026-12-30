/**
 * IMPORTS
 */
import { useMemo, useState } from "react";
import { useNavigate } from "react-router";
import { useEmpresasAtivas } from "@/modules/empresas/presentation/hooks/use-empresas-ativas";
import { useDefinirFormaPagamentoDaEmpresa } from "@/modules/formas-pagamento/presentation/hooks/use-definir-forma-pagamento-da-empresa";
import { useFormasPagamentoDaEmpresa } from "@/modules/formas-pagamento/presentation/hooks/use-formas-pagamento-da-empresa";
import { useSessionStore } from "@/shared/data/store/session/session-store";
import type { FormaPagamento } from "@/shared/interfaces/http/formas-pagamento/forma-pagamento-da-empresa";
import type { PaginacaoDaLista } from "@/shared/presentation/hooks/use-paginacao-da-lista";
import { usePaginacaoLocal } from "@/shared/presentation/hooks/use-paginacao-local";
import { ROUTES } from "@/shared/presentation/routes/routes";

/** Opção do seletor de empresa (só para o admin). */
type OpcaoEmpresa = {
  value: string;
  label: string;
};

/** Linha da lista, já pronta para exibir. */
type FormaPagamentoItem = {
  forma: FormaPagamento;
  nome: string;
  /** Criada pela empresa no painel (não é padrão do sistema). */
  isDaEmpresa: boolean;
  /** O motorista da empresa pode escolher no abastecimento. */
  isAtiva: boolean;
  /** Esta forma está sendo alterada agora. */
  isAlterando: boolean;
};

type FormasPagamentoViewModel = {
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
  itens: FormaPagamentoItem[];
  paginacao: PaginacaoDaLista;
  onAlternarForma: (forma: FormaPagamento, ativo: boolean) => void;
  onNovaForma: () => void;
};

const useFormasPagamentoViewModel = (): FormasPagamentoViewModel => {
  const navigate = useNavigate();
  // Gestor (com empresa) gerencia a própria; admin sem empresa escolhe qual.
  const empresaDaSessao = useSessionStore((state) => state.usuario?.empresa ?? null);
  const isEscolhendoEmpresa = empresaDaSessao === null;
  const [empresaSelecionada, setEmpresaSelecionada] = useState("");

  const empresasAtivas = useEmpresasAtivas(isEscolhendoEmpresa);
  // Gestor: sem empresaId (o backend usa a da sessão). Admin: a escolhida.
  const empresaId = isEscolhendoEmpresa ? empresaSelecionada || undefined : undefined;
  const isAguardandoEmpresa = isEscolhendoEmpresa && !empresaSelecionada;

  const formasPagamento = useFormasPagamentoDaEmpresa(empresaId, !isAguardandoEmpresa);
  const definirForma = useDefinirFormaPagamentoDaEmpresa(empresaId);
  const alterando = definirForma.isPending ? (definirForma.variables?.forma ?? null) : null;

  const empresas = useMemo<OpcaoEmpresa[]>(
    () =>
      (empresasAtivas.data ?? []).map((empresa) => ({
        value: empresa.id,
        label: empresa.nomeFantasia ?? empresa.razaoSocial,
      })),
    [empresasAtivas.data],
  );

  const todosOsItens = useMemo<FormaPagamentoItem[]>(
    () =>
      (formasPagamento.data ?? []).map((forma) => ({
        forma: forma.forma,
        nome: forma.nome,
        isDaEmpresa: !forma.padrao,
        isAtiva: forma.ativo,
        isAlterando: forma.forma === alterando,
      })),
    [formasPagamento.data, alterando],
  );

  const nomeDaEmpresaSelecionada = empresas.find((empresa) => empresa.value === empresaSelecionada)?.label;

  const { itens, paginacao } = usePaginacaoLocal(todosOsItens, "formas de pagamento");

  return {
    titulo: "Formas pagamento",
    subtitulo: empresaDaSessao
      ? (empresaDaSessao.nomeFantasia ?? empresaDaSessao.razaoSocial)
      : (nomeDaEmpresaSelecionada ?? "Escolha a empresa"),
    ajuda:
      "Desligada, a forma de pagamento deixa de aparecer para o motorista no abastecimento assim que o app sincronizar.",
    isEscolhendoEmpresa,
    empresas,
    isCarregandoEmpresas: empresasAtivas.isLoading,
    empresaSelecionada,
    onSelecionarEmpresa: setEmpresaSelecionada,
    isAguardandoEmpresa,
    isLoading: !isAguardandoEmpresa && formasPagamento.isLoading,
    itens,
    paginacao,
    onAlternarForma: (forma, ativo) => definirForma.mutate({ forma, ativo, empresaId }),
    // O admin leva a empresa já escolhida para o formulário.
    onNovaForma: () =>
      navigate(
        empresaId
          ? `${ROUTES.novaFormaPagamento}?${new URLSearchParams({ empresaId }).toString()}`
          : ROUTES.novaFormaPagamento,
      ),
  };
};

/**
 * EXPORTS
 */
export type { FormaPagamentoItem, FormasPagamentoViewModel, OpcaoEmpresa };
export { useFormasPagamentoViewModel };
