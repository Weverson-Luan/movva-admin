/**
 * IMPORTS
 */
import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo } from "react";
import { type Control, useForm } from "react-hook-form";
import { useNavigate, useParams, useSearchParams } from "react-router";
import { useAtualizarFotoMotorista } from "@/modules/motoristas/presentation/hooks/use-atualizar-foto-motorista";
import { useDetalhesMotorista } from "@/modules/motoristas/presentation/hooks/use-detalhes-motorista";
import { useEditarCadastroMotorista } from "@/modules/motoristas/presentation/hooks/use-editar-cadastro-motorista";
import {
  type EditarMotoristaFormData,
  editarMotoristaSchema,
} from "@/modules/motoristas/presentation/schemas/editar-motorista.schema";
import {
  CATEGORIAS_CNH,
  type OpcaoSelecao,
  SITUACOES_MOTORISTA,
} from "@/modules/motoristas/presentation/view-model/opcoes-motorista";
import {
  type AbaDoMotorista,
  type AvaliacaoDaManutencao,
  type TabelaHistorico,
  useHistoricoMotoristaViewModel,
} from "@/modules/motoristas/presentation/view-model/use-historico-motorista-view-model";
import type { MotoristaDetalhesResponse, SituacaoMotorista } from "@/shared/interfaces/http/motoristas/motorista";
import { ROUTES } from "@/shared/presentation/routes/routes";
import { diasAte, formatarDataDoCalendario, formatarDataHora, SEM_VALOR } from "@/shared/utils/datas";
import { formatarCpf, formatarTelefone } from "@/shared/utils/mascaras";
import { showSuccessToast } from "@/shared/utils/toast";

/** Selo ao lado de um valor (ex.: validade da CNH); o tom vira cor do tema no componente. */
type DestaqueDetalhe = {
  texto: string;
  tom: "success" | "warning" | "danger";
};

/** Um dado já formatado para exibir. */
type CampoDetalheItem = {
  rotulo: string;
  valor: string;
  destaque: DestaqueDetalhe | null;
};

/** Um cartão da tela: título, descrição e seus dados. */
type SecaoDetalhe = {
  titulo: string;
  descricao: string;
  campos: CampoDetalheItem[];
};

/** Cabeçalho do perfil (foto, nome, situação). */
type PerfilDoMotorista = {
  nome: string;
  foto: string | null;
  situacao: SituacaoMotorista;
  resumo: string;
};

/** Uma aba do detalhe: valor (vai na URL, `?aba=`) e rótulo. */
type AbaDetalheItem = {
  value: AbaDoMotorista;
  label: string;
};

type DetalheMotoristaViewModel = {
  isLoading: boolean;
  /** Aba aberta; vem da URL, então o F5 e o link compartilhado abrem nela. */
  aba: AbaDoMotorista;
  abas: AbaDetalheItem[];
  onTrocarAba: (aba: AbaDoMotorista) => void;
  /** Lista da aba aberta; null na aba "cadastro". */
  tabelaHistorico: TabelaHistorico | null;
  /** Diálogo de aprovar/reprovar uma manutenção da aba Manutenções. */
  avaliacaoManutencao: AvaliacaoDaManutencao;
  isNaoEncontrado: boolean;
  perfil: PerfilDoMotorista | null;
  secoes: SecaoDetalhe[];
  isEnviandoFoto: boolean;
  onSelecionarFoto: (arquivo: File) => void;
  onVoltar: () => void;
  /** Aba "Editar dados": o formulário com Salvar e Cancelar no lugar dos cartões. */
  isEditando: boolean;
  control: Control<EditarMotoristaFormData>;
  categoriasCnh: OpcaoSelecao[];
  situacoes: OpcaoSelecao[];
  isSalvando: boolean;
  onCancelarEdicao: () => void;
  onSalvar: () => void;
};

const ABAS: AbaDetalheItem[] = [
  { value: "cadastro", label: "Cadastro" },
  { value: "editar", label: "Editar dados" },
  { value: "atividades", label: "Atividades" },
  { value: "assinaturas", label: "Assinaturas" },
  { value: "abastecimentos", label: "Abastecimentos" },
  { value: "manutencoes", label: "Manutenções" },
];

const ABA_PADRAO: AbaDoMotorista = "cadastro";
const PAGINA_INICIAL = 1;
const LIMITE_PADRAO = 20;
const LIMITE_MAXIMO = 100;

/** `?pagina=`/`?porPagina=` inválido (ou ausente) volta para o padrão. */
const lerNumero = (valor: string | null, padrao: number, maximo = Number.POSITIVE_INFINITY) => {
  const numero = Number(valor);
  return Number.isInteger(numero) && numero >= 1 && numero <= maximo ? numero : padrao;
};

/** `?aba=` desconhecida (ou sem ela) abre no cadastro. */
const lerAba = (valor: string | null): AbaDoMotorista => ABAS.find((aba) => aba.value === valor)?.value ?? ABA_PADRAO;

/** A partir de quantos dias para vencer a CNH ganha o alerta amarelo. */
const DIAS_DE_ALERTA_DA_CNH = 30;

const campo = (rotulo: string, valor: string | null | undefined, destaque: DestaqueDetalhe | null = null) => ({
  rotulo,
  valor: valor || SEM_VALOR,
  destaque,
});

// Vencida (vermelho), vence em até 30 dias (amarelo) ou válida (verde).
const destaqueDaValidadeCnh = (validade: string | null): DestaqueDetalhe | null => {
  if (!validade) return null;
  const dias = diasAte(validade);
  if (dias < 0) return { texto: `Vencida há ${-dias} dia${dias === -1 ? "" : "s"}`, tom: "danger" };
  if (dias === 0) return { texto: "Vence hoje", tom: "warning" };
  if (dias <= DIAS_DE_ALERTA_DA_CNH) return { texto: `Vence em ${dias} dia${dias === 1 ? "" : "s"}`, tom: "warning" };
  return { texto: "Válida", tom: "success" };
};

const TOM_DA_SITUACAO: Record<SituacaoMotorista, DestaqueDetalhe["tom"]> = {
  ativo: "success",
  afastado: "warning",
  ferias: "warning",
  desligado: "danger",
};

const TEXTO_DA_SITUACAO: Record<SituacaoMotorista, string> = {
  ativo: "Em atividade",
  afastado: "Fora de escala",
  ferias: "Fora de escala",
  desligado: "Sem vínculo",
};

const rotuloDaSituacao = (situacao: SituacaoMotorista) =>
  SITUACOES_MOTORISTA.find((opcao) => opcao.value === situacao)?.label ?? situacao;

// Selo ao lado da situação: verde ativo, amarelo afastado/férias, vermelho desligado.
const destaqueDaSituacao = (situacao: SituacaoMotorista): DestaqueDetalhe => ({
  texto: TEXTO_DA_SITUACAO[situacao],
  tom: TOM_DA_SITUACAO[situacao],
});

const FORMULARIO_VAZIO: EditarMotoristaFormData = {
  nome: "",
  email: "",
  cpf: "",
  telefone: "",
  matricula: "",
  cnhNumero: "",
  cnhCategoria: "",
  cnhValidade: "",
  dataAdmissao: "",
  situacao: "ativo",
};

// O formulário começa com o que está gravado; CPF e telefone já com máscara, datas AAAA-MM-DD.
const toFormulario = (motorista: MotoristaDetalhesResponse): EditarMotoristaFormData => ({
  nome: motorista.nome,
  email: motorista.email ?? "",
  cpf: motorista.cpf ? formatarCpf(motorista.cpf) : "",
  telefone: motorista.telefone ? formatarTelefone(motorista.telefone) : "",
  matricula: motorista.matricula ?? "",
  cnhNumero: motorista.cnhNumero ?? "",
  cnhCategoria: motorista.cnhCategoria ?? "",
  cnhValidade: motorista.cnhValidade ?? "",
  dataAdmissao: motorista.dataAdmissao ?? "",
  situacao: motorista.situacao,
});

const toSecoes = (motorista: MotoristaDetalhesResponse): SecaoDetalhe[] => {
  const { veiculoAtual, empresa } = motorista;
  const veiculo = veiculoAtual ? [veiculoAtual.marca, veiculoAtual.modelo].filter(Boolean).join(" ") : null;

  return [
    {
      titulo: "Acesso ao app",
      descricao: "Login que o motorista usa no aplicativo.",
      campos: [
        campo("Usuário", motorista.usuario),
        campo("Login", motorista.ativo ? "Ativo" : "Inativo", {
          texto: motorista.ativo ? "Pode entrar" : "Bloqueado",
          tom: motorista.ativo ? "success" : "danger",
        }),
        campo("Último acesso", motorista.ultimoLoginEm ? formatarDataHora(motorista.ultimoLoginEm) : "Nunca entrou"),
        campo("Situação", rotuloDaSituacao(motorista.situacao), destaqueDaSituacao(motorista.situacao)),
      ],
    },
    {
      titulo: "Contato",
      descricao: "Dados pessoais e formas de contato.",
      campos: [
        campo("E-mail", motorista.email),
        campo("CPF", motorista.cpf ? formatarCpf(motorista.cpf) : null),
        campo("Telefone", motorista.telefone ? formatarTelefone(motorista.telefone) : null),
      ],
    },
    {
      titulo: "Vínculo com a empresa",
      descricao: "Empresa, matrícula e admissão.",
      campos: [
        campo("Empresa", empresa.nomeFantasia ?? empresa.razaoSocial),
        campo("Razão social", empresa.razaoSocial),
        campo("Matrícula", motorista.matricula),
        campo("Admissão", formatarDataDoCalendario(motorista.dataAdmissao)),
      ],
    },
    {
      titulo: "CNH",
      descricao: "Carteira de habilitação.",
      campos: [
        campo("Número", motorista.cnhNumero),
        campo("Categoria", motorista.cnhCategoria),
        campo(
          "Validade",
          formatarDataDoCalendario(motorista.cnhValidade),
          destaqueDaValidadeCnh(motorista.cnhValidade),
        ),
      ],
    },
    {
      titulo: "Veículo atual",
      descricao: "Veículo que o motorista dirige agora.",
      campos: veiculoAtual
        ? [
            campo("Placa", veiculoAtual.placa),
            campo("Veículo", veiculo),
            campo("Vinculado desde", formatarDataHora(veiculoAtual.vinculadoDesde)),
          ]
        : [campo("Veículo", "Sem veículo vinculado")],
    },
    {
      titulo: "Registro",
      descricao: "Histórico do cadastro.",
      campos: [
        campo("Cadastrado em", formatarDataHora(motorista.criadoEm)),
        campo("Atualizado em", formatarDataHora(motorista.atualizadoEm)),
      ],
    },
  ];
};

const useDetalheMotoristaViewModel = (): DetalheMotoristaViewModel => {
  const navigate = useNavigate();
  const { id: motoristaId = "" } = useParams<{ id: string }>();
  const detalhes = useDetalhesMotorista(motoristaId);
  const atualizarFoto = useAtualizarFotoMotorista(motoristaId);
  const editarCadastro = useEditarCadastroMotorista(motoristaId);
  const motorista = detalhes.data;
  const [searchParams, setSearchParams] = useSearchParams();
  const aba = lerAba(searchParams.get("aba"));
  const pagina = lerNumero(searchParams.get("pagina"), PAGINA_INICIAL);
  const limite = lerNumero(searchParams.get("porPagina"), LIMITE_PADRAO, LIMITE_MAXIMO);

  // Aba, página e tamanho ficam na URL. `replace`: navegar nas abas e páginas não empilha
  // histórico (o "voltar" do navegador sai da tela). O padrão não vai para a URL.
  const irPara = (novaAba: AbaDoMotorista, novaPagina: number, novoLimite: number) => {
    const params: Record<string, string> = {};
    if (novaAba !== ABA_PADRAO) params.aba = novaAba;
    if (novaPagina !== PAGINA_INICIAL) params.pagina = String(novaPagina);
    if (novoLimite !== LIMITE_PADRAO) params.porPagina = String(novoLimite);
    setSearchParams(params, { replace: true });
  };

  const { tabela: tabelaHistorico, avaliacao: avaliacaoManutencao } = useHistoricoMotoristaViewModel({
    motoristaId,
    usuarioId: motorista?.usuarioId,
    aba,
    pagina,
    limite,
    onIrParaPagina: (novaPagina) => irPara(aba, novaPagina, limite),
    // Outro tamanho muda o que cabe em cada página: volta para a primeira.
    onTrocarLimite: (novoLimite) => irPara(aba, PAGINA_INICIAL, novoLimite),
  });

  const formularioDoMotorista = useMemo(() => (motorista ? toFormulario(motorista) : undefined), [motorista]);

  // `values`: aberto direto na aba (F5, link), o formulário se preenche quando o motorista chega.
  // `keepDirtyValues`: um dado que muda no meio da edição (ex.: foto nova) não apaga o que foi digitado.
  const { control, handleSubmit, reset } = useForm<EditarMotoristaFormData>({
    resolver: zodResolver(editarMotoristaSchema),
    defaultValues: FORMULARIO_VAZIO,
    values: formularioDoMotorista,
    resetOptions: { keepDirtyValues: true },
  });

  // Ao entrar na edição, o formulário pega o que está na tela agora (descarta edição abandonada).
  const descartarEdicao = () => {
    if (formularioDoMotorista) reset(formularioDoMotorista);
  };

  // Outra aba começa na primeira página; o "Por página" escolhido continua.
  const onTrocarAba = (novaAba: AbaDoMotorista) => {
    if (novaAba === "editar") descartarEdicao();
    irPara(novaAba, PAGINA_INICIAL, limite);
  };

  const secoes = useMemo(() => (motorista ? toSecoes(motorista) : []), [motorista]);

  // Salvou ou cancelou: volta para o cadastro.
  const voltarParaCadastro = () => irPara(ABA_PADRAO, PAGINA_INICIAL, limite);

  const onSalvar = handleSubmit((dados) => {
    editarCadastro.mutate(dados, {
      onSuccess: (atualizado) => {
        showSuccessToast(`Cadastro de ${atualizado.nome} atualizado.`);
        voltarParaCadastro();
      },
    });
  });

  return {
    isLoading: detalhes.isLoading,
    aba,
    abas: ABAS,
    onTrocarAba,
    tabelaHistorico,
    avaliacaoManutencao,
    isNaoEncontrado: detalhes.isError && !motorista,
    perfil: motorista
      ? {
          nome: motorista.nome,
          foto: motorista.foto,
          situacao: motorista.situacao,
          resumo: [
            motorista.matricula && `Matrícula ${motorista.matricula}`,
            motorista.empresa.nomeFantasia ?? motorista.empresa.razaoSocial,
          ]
            .filter(Boolean)
            .join(" · "),
        }
      : null,
    secoes,
    isEnviandoFoto: atualizarFoto.isPending,
    onSelecionarFoto: (arquivo) => atualizarFoto.mutate(arquivo),
    onVoltar: () => navigate(ROUTES.motoristas),
    isEditando: aba === "editar",
    control,
    categoriasCnh: CATEGORIAS_CNH,
    situacoes: SITUACOES_MOTORISTA,
    isSalvando: editarCadastro.isPending,
    onCancelarEdicao: () => {
      descartarEdicao();
      voltarParaCadastro();
    },
    onSalvar: () => void onSalvar(),
  };
};

/**
 * EXPORTS
 */
export type {
  AbaDetalheItem,
  CampoDetalheItem,
  DestaqueDetalhe,
  DetalheMotoristaViewModel,
  PerfilDoMotorista,
  SecaoDetalhe,
};
export { useDetalheMotoristaViewModel };
