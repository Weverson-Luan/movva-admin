/**
 * IMPORTS
 */
import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo } from "react";
import { type Control, useForm } from "react-hook-form";
import { useNavigate, useSearchParams } from "react-router";
import { useEmpresasAtivas } from "@/modules/empresas/presentation/hooks/use-empresas-ativas";
import { useCriarTipoManutencao } from "@/modules/tipos-manutencao/presentation/hooks/use-criar-tipo-manutencao";
import {
  type NovoTipoManutencaoFormData,
  novoTipoManutencaoSchema,
} from "@/modules/tipos-manutencao/presentation/schemas/novo-tipo-manutencao.schema";
import type { OpcaoEmpresa } from "@/modules/tipos-manutencao/presentation/view-model/use-tipos-manutencao-view-model";
import { useSessionStore } from "@/shared/data/store/session/session-store";
import type { CategoriaTipoManutencao } from "@/shared/interfaces/http/tipos-manutencao/tipo-manutencao-da-empresa";
import { ROUTES } from "@/shared/presentation/routes/routes";
import { showSuccessToast } from "@/shared/utils/toast";

/** Uma opção de categoria do formulário. */
type OpcaoCategoria = {
  value: CategoriaTipoManutencao;
  label: string;
};

const CATEGORIAS: OpcaoCategoria[] = [
  { value: "preventiva", label: "Preventiva" },
  { value: "corretiva", label: "Corretiva" },
  { value: "preditiva", label: "Preditiva" },
];

type NovoTipoManutencaoViewModel = {
  titulo: string;
  subtitulo: string;
  aviso: string;
  control: Control<NovoTipoManutencaoFormData>;
  categorias: OpcaoCategoria[];
  /** Admin (sem empresa na sessão) escolhe a empresa dona; gestor não vê o campo. */
  isEscolhendoEmpresa: boolean;
  empresas: OpcaoEmpresa[];
  isCarregandoEmpresas: boolean;
  isSubmitting: boolean;
  onCancelar: () => void;
  onSubmit: () => void;
};

/** Parâmetro da URL com a empresa que o admin já escolheu na lista. */
const PARAMETRO_EMPRESA = "empresaId";

const useNovoTipoManutencaoViewModel = (): NovoTipoManutencaoViewModel => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const criarTipoManutencao = useCriarTipoManutencao();

  // Gestor cria na própria empresa; admin escolhe (vem preenchida com a da lista, se houver).
  const empresaDaSessao = useSessionStore((state) => state.usuario?.empresa ?? null);
  const isEscolhendoEmpresa = empresaDaSessao === null;
  const empresasAtivas = useEmpresasAtivas(isEscolhendoEmpresa);

  const { control, handleSubmit, setError } = useForm<NovoTipoManutencaoFormData>({
    resolver: zodResolver(novoTipoManutencaoSchema),
    defaultValues: {
      nome: "",
      categoria: "preventiva",
      descricao: "",
      empresaId: searchParams.get(PARAMETRO_EMPRESA) ?? "",
    },
  });

  const empresas = useMemo<OpcaoEmpresa[]>(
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

    criarTipoManutencao.mutate(
      {
        nome: dados.nome,
        categoria: dados.categoria,
        descricao: dados.descricao,
        empresaId: isEscolhendoEmpresa ? dados.empresaId : undefined,
      },
      {
        onSuccess: (tipo) => {
          showSuccessToast(`${tipo.nome} criado. Já aparece para os motoristas depois que o app sincronizar.`);
          navigate(ROUTES.tiposManutencao);
        },
      },
    );
  });

  return {
    titulo: "Novo tipo de manutenção",
    subtitulo: empresaDaSessao
      ? (empresaDaSessao.nomeFantasia ?? empresaDaSessao.razaoSocial)
      : "Disponível só para a empresa escolhida.",
    aviso:
      "O tipo novo vale só para esta empresa e nasce ligado; ele pode ser desligado depois na lista. Os tipos globais continuam para todas as empresas.",
    control,
    categorias: CATEGORIAS,
    isEscolhendoEmpresa,
    empresas,
    isCarregandoEmpresas: empresasAtivas.isLoading,
    isSubmitting: criarTipoManutencao.isPending,
    onCancelar: () => navigate(ROUTES.tiposManutencao),
    onSubmit: () => void onSubmit(),
  };
};

/**
 * EXPORTS
 */
export type { NovoTipoManutencaoViewModel };
export { useNovoTipoManutencaoViewModel };
