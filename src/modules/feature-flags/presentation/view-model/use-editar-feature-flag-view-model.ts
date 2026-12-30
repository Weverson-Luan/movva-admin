/**
 * IMPORTS
 */
import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo } from "react";
import { type Control, useForm } from "react-hook-form";
import { useNavigate, useParams, useSearchParams } from "react-router";
import { nomeDaFeatureFlag } from "@/modules/feature-flags/domain/rules/nome-da-feature-flag";
import { useEditarFeatureFlagDaEmpresa } from "@/modules/feature-flags/presentation/hooks/use-editar-feature-flag-da-empresa";
import { useFeatureFlagsDaEmpresa } from "@/modules/feature-flags/presentation/hooks/use-feature-flags-da-empresa";
import {
  type EditarFeatureFlagFormData,
  editarFeatureFlagSchema,
} from "@/modules/feature-flags/presentation/schemas/feature-flag.schema";
import {
  type QuemRecebeViewModel,
  useQuemRecebeViewModel,
} from "@/modules/feature-flags/presentation/view-model/use-quem-recebe-view-model";
import { useSessionStore } from "@/shared/data/store/session/session-store";
import { PARAMETRO_EMPRESA } from "@/shared/presentation/routes/parametro-empresa";
import { ROUTES } from "@/shared/presentation/routes/routes";
import { showSuccessToast } from "@/shared/utils/toast";

type EditarFeatureFlagViewModel = {
  titulo: string;
  subtitulo: string;
  chave: string;
  control: Control<EditarFeatureFlagFormData>;
  isCarregando: boolean;
  /** Não existe, é do sistema ou falta a empresa na URL do admin: nada a editar. */
  isNaoEncontrada: boolean;
  /** Motoristas vinculados: cada mudança é salva na hora, sem o "Salvar alterações". */
  quemRecebe: QuemRecebeViewModel;
  isSubmitting: boolean;
  onVoltar: () => void;
  onSubmit: () => void;
};

const useEditarFeatureFlagViewModel = (): EditarFeatureFlagViewModel => {
  const navigate = useNavigate();
  const { id: featureFlagId = "" } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const editarFeatureFlag = useEditarFeatureFlagDaEmpresa();

  // Gestor: sem empresaId (o backend usa a da sessão). Admin: a escolhida na lista, que vem na URL.
  const isAdmin = useSessionStore((state) => !state.usuario?.empresa);
  const empresaId = isAdmin ? (searchParams.get(PARAMETRO_EMPRESA) ?? undefined) : undefined;
  const isSemEmpresa = isAdmin && !empresaId;

  const { data, isLoading } = useFeatureFlagsDaEmpresa(empresaId, !isSemEmpresa);
  // Só as criadas pela empresa são editáveis: as do sistema ficam com o admin.
  const featureFlag = data?.find(({ id, empresaId: dona }) => id === featureFlagId && dona !== null);

  const quemRecebe = useQuemRecebeViewModel(featureFlagId, empresaId, featureFlag !== undefined);

  // Sem nome ainda (criada antes do campo existir): o campo vem vazio para a pessoa preencher.
  const formulario = useMemo(
    () => (featureFlag ? { nome: featureFlag.nome ?? "", descricao: featureFlag.descricao ?? "" } : undefined),
    [featureFlag],
  );
  const { control, handleSubmit } = useForm<EditarFeatureFlagFormData>({
    resolver: zodResolver(editarFeatureFlagSchema),
    defaultValues: { nome: "", descricao: "" },
    values: formulario,
    resetOptions: { keepDirtyValues: true },
  });

  const voltarParaLista = () =>
    navigate({
      pathname: ROUTES.funcionalidades,
      search: empresaId ? new URLSearchParams({ [PARAMETRO_EMPRESA]: empresaId }).toString() : "",
    });

  const onSubmit = handleSubmit((dados) =>
    editarFeatureFlag.mutate(
      { featureFlagId, ...dados, empresaId },
      {
        onSuccess: (salva) => {
          showSuccessToast(`${nomeDaFeatureFlag(salva)} atualizada.`);
          voltarParaLista();
        },
      },
    ),
  );

  return {
    titulo: featureFlag ? nomeDaFeatureFlag(featureFlag) : "Editar funcionalidade",
    subtitulo: "Nome, descrição e os motoristas que recebem.",
    chave: featureFlag?.chave ?? "",
    control,
    isCarregando: !isSemEmpresa && isLoading,
    isNaoEncontrada: !featureFlag && (isSemEmpresa || !isLoading),
    quemRecebe,
    isSubmitting: editarFeatureFlag.isPending,
    onVoltar: voltarParaLista,
    onSubmit: () => void onSubmit(),
  };
};

/**
 * EXPORTS
 */
export type { EditarFeatureFlagViewModel };
export { useEditarFeatureFlagViewModel };
