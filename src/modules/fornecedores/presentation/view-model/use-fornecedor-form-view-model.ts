/**
 * IMPORTS
 */
import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo, useState } from "react";
import { type Control, useForm } from "react-hook-form";
import { useNavigate, useParams, useSearchParams } from "react-router";
import { useEmpresasAtivas } from "@/modules/empresas/presentation/hooks/use-empresas-ativas";
import { ENDERECO_VAZIO, toEnderecoFormulario } from "@/modules/enderecos/presentation/schemas/endereco.schema";
import { UFS } from "@/modules/enderecos/presentation/view-model/opcoes-endereco";
import { useFornecedor } from "@/modules/fornecedores/presentation/hooks/use-fornecedor";
import { useSalvarFornecedor } from "@/modules/fornecedores/presentation/hooks/use-salvar-fornecedor";
import {
  type FornecedorFormData,
  fornecedorSchema,
} from "@/modules/fornecedores/presentation/schemas/fornecedor.schema";
import { type OpcaoSelecao, RAMOS } from "@/modules/fornecedores/presentation/view-model/opcoes-fornecedor";
import { useSessionStore } from "@/shared/data/store/session/session-store";
import type { FornecedorResponse } from "@/shared/interfaces/http/fornecedores/fornecedor";
import { ROUTES } from "@/shared/presentation/routes/routes";
import { formatarCnpj, formatarTelefone } from "@/shared/utils/mascaras";
import { showSuccessToast } from "@/shared/utils/toast";

type FornecedorFormViewModel = {
  titulo: string;
  subtitulo: string;
  textoSalvar: string;
  control: Control<FornecedorFormData>;
  ramos: OpcaoSelecao[];
  ufs: OpcaoSelecao[];
  /** Admin (sem empresa na sessão) escolhe a empresa dona, só na criação. */
  isEscolhendoEmpresa: boolean;
  empresas: OpcaoSelecao[];
  isCarregandoEmpresas: boolean;
  /** Edição esperando o fornecedor chegar: o formulário ainda não tem os dados. */
  isCarregando: boolean;
  isSubmitting: boolean;
  onCancelar: () => void;
  /** Valida o formulário e, se estiver certo, abre a confirmação (ainda não salva). */
  onSubmit: () => void;
  confirmacao: ConfirmacaoDoSalvamento;
};

type ConfirmacaoDoSalvamento = {
  aberto: boolean;
  titulo: string;
  descricao: string;
  textoConfirmar: string;
  onConfirmar: () => void;
  onVoltar: () => void;
};

/** Parâmetro da URL com a empresa que o admin já escolheu na lista. */
const PARAMETRO_EMPRESA = "empresaId";

const formularioVazio = (empresaId: string): FornecedorFormData => ({
  tipo: "",
  nomeFantasia: "",
  razaoSocial: "",
  cnpj: "",
  telefone: "",
  email: "",
  empresaId,
  endereco: ENDERECO_VAZIO,
});

/** Fornecedor da API → formulário (com as máscaras de CNPJ, telefone e CEP). */
const toFormulario = (fornecedor: FornecedorResponse): FornecedorFormData => ({
  tipo: fornecedor.tipo ?? "",
  nomeFantasia: fornecedor.nomeFantasia ?? "",
  razaoSocial: fornecedor.razaoSocial ?? "",
  cnpj: fornecedor.cnpj ? formatarCnpj(fornecedor.cnpj) : "",
  telefone: fornecedor.telefone ? formatarTelefone(fornecedor.telefone) : "",
  email: fornecedor.email ?? "",
  empresaId: fornecedor.empresaId,
  endereco: toEnderecoFormulario(fornecedor.endereco),
});

const listaDeCampos = new Intl.ListFormat("pt-BR", { style: "long", type: "conjunction" });

/** Campos que ficaram em branco, para o gestor ver se terminou. O endereço é tudo ou nada. */
const camposEmBranco = (dados: FornecedorFormData): string[] => {
  const campos: [string, boolean][] = [
    ["nome fantasia", dados.nomeFantasia.trim() !== ""],
    ["razão social", dados.razaoSocial.trim() !== ""],
    ["ramo", dados.tipo !== ""],
    ["CNPJ", dados.cnpj !== ""],
    ["telefone", dados.telefone !== ""],
    ["e-mail", dados.email !== ""],
    ["endereço", dados.endereco.cep !== ""],
  ];
  return campos.filter(([, isPreenchido]) => !isPreenchido).map(([nome]) => nome);
};

const descreverConfirmacao = (dados: FornecedorFormData): string => {
  const emBranco = camposEmBranco(dados);
  return emBranco.length > 0
    ? `Ainda em branco: ${listaDeCampos.format(emBranco)}. Você pode salvar assim ou continuar preenchendo.`
    : "Confira se as informações e o endereço do fornecedor estão corretos antes de salvar.";
};

// Um formulário para criar (/fornecedores/novo) e editar (/fornecedores/:id): na edição, carrega o
// fornecedor. A empresa dele não muda na edição.
const useFornecedorFormViewModel = (): FornecedorFormViewModel => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const fornecedorId = id ?? null;
  const fornecedor = useFornecedor(fornecedorId);
  const salvarFornecedor = useSalvarFornecedor();

  // Dados já validados, à espera do "sim" do gestor; null = confirmação fechada.
  const [dadosParaConfirmar, setDadosParaConfirmar] = useState<FornecedorFormData | null>(null);

  const empresaDaSessao = useSessionStore((state) => state.usuario?.empresa ?? null);
  const isEscolhendoEmpresa = empresaDaSessao === null && fornecedorId === null;
  const empresasAtivas = useEmpresasAtivas(isEscolhendoEmpresa);

  const formulario = useMemo(() => (fornecedor.data ? toFormulario(fornecedor.data) : undefined), [fornecedor.data]);

  const { control, handleSubmit, setError } = useForm<FornecedorFormData>({
    resolver: zodResolver(fornecedorSchema),
    defaultValues: formularioVazio(searchParams.get(PARAMETRO_EMPRESA) ?? ""),
    values: formulario,
    resetOptions: { keepDirtyValues: true },
  });

  const empresas = useMemo<OpcaoSelecao[]>(
    () =>
      (empresasAtivas.data ?? []).map((empresa) => ({
        value: empresa.id,
        label: empresa.nomeFantasia ?? empresa.razaoSocial,
      })),
    [empresasAtivas.data],
  );

  const onSubmit = handleSubmit((dados) => {
    if (isEscolhendoEmpresa && !dados.empresaId) {
      setError("empresaId", { message: "Selecione a empresa." });
      return;
    }

    setDadosParaConfirmar(dados);
  });

  const salvar = () => {
    if (!dadosParaConfirmar) return;

    salvarFornecedor.mutate(
      {
        fornecedorId,
        enderecoIdAtual: fornecedor.data?.enderecoId ?? null,
        empresaId: isEscolhendoEmpresa ? dadosParaConfirmar.empresaId : undefined,
        dados: dadosParaConfirmar,
      },
      {
        onSuccess: (salvo) => {
          const nome = salvo.nomeFantasia ?? salvo.razaoSocial ?? "Fornecedor";
          showSuccessToast(fornecedorId ? `${nome} atualizado.` : `${nome} cadastrado.`);
          navigate(ROUTES.fornecedores);
        },
        // Volta ao formulário com o que foi digitado, para corrigir (ex.: CNPJ já usado).
        onError: () => setDadosParaConfirmar(null),
      },
    );
  };

  const nomeAtual = fornecedor.data?.nomeFantasia ?? fornecedor.data?.razaoSocial;

  return {
    titulo: fornecedorId ? (nomeAtual ?? "Editar fornecedor") : "Novo fornecedor",
    subtitulo: empresaDaSessao
      ? (empresaDaSessao.nomeFantasia ?? empresaDaSessao.razaoSocial)
      : "Aparece só para os motoristas da empresa dona ao lançar manutenção.",
    textoSalvar: fornecedorId ? "Salvar alterações" : "Cadastrar fornecedor",
    control,
    ramos: RAMOS,
    ufs: UFS,
    isEscolhendoEmpresa,
    empresas,
    isCarregandoEmpresas: empresasAtivas.isLoading,
    isCarregando: fornecedorId !== null && fornecedor.isLoading,
    isSubmitting: salvarFornecedor.isPending,
    onCancelar: () => navigate(ROUTES.fornecedores),
    onSubmit: () => void onSubmit(),
    confirmacao: {
      aberto: dadosParaConfirmar !== null,
      titulo: fornecedorId ? "Salvar as alterações do fornecedor?" : "Cadastrar este fornecedor?",
      descricao: dadosParaConfirmar ? descreverConfirmacao(dadosParaConfirmar) : "",
      textoConfirmar: fornecedorId ? "Sim, salvar" : "Sim, cadastrar",
      onConfirmar: salvar,
      onVoltar: () => setDadosParaConfirmar(null),
    },
  };
};

/**
 * EXPORTS
 */
export type { FornecedorFormViewModel };
export { useFornecedorFormViewModel };
