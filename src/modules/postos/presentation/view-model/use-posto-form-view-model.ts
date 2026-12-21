/**
 * IMPORTS
 */
import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo } from "react";
import { type Control, useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router";
import { ENDERECO_VAZIO, toEnderecoFormulario } from "@/modules/enderecos/presentation/schemas/endereco.schema";
import { type OpcaoSelecao, UFS } from "@/modules/enderecos/presentation/view-model/opcoes-endereco";
import { usePosto } from "@/modules/postos/presentation/hooks/use-posto";
import { useSalvarPosto } from "@/modules/postos/presentation/hooks/use-salvar-posto";
import { type PostoFormData, postoSchema } from "@/modules/postos/presentation/schemas/posto.schema";
import type { PostoResponse } from "@/shared/interfaces/http/postos/posto";
import { ROUTES } from "@/shared/presentation/routes/routes";
import { formatarCnpj, formatarTelefone } from "@/shared/utils/mascaras";
import { showSuccessToast } from "@/shared/utils/toast";

type PostoFormViewModel = {
  titulo: string;
  subtitulo: string;
  textoSalvar: string;
  control: Control<PostoFormData>;
  ufs: OpcaoSelecao[];
  /** Edição esperando o posto chegar: o formulário ainda não tem os dados. */
  isCarregando: boolean;
  isSubmitting: boolean;
  onCancelar: () => void;
  onSubmit: () => void;
};

const FORMULARIO_VAZIO: PostoFormData = {
  nomeFantasia: "",
  razaoSocial: "",
  cnpj: "",
  rede: "",
  bandeira: "",
  telefone: "",
  email: "",
  conveniado: false,
  endereco: ENDERECO_VAZIO,
};

/** Posto da API → formulário (com as máscaras de CNPJ, telefone e CEP). */
const toFormulario = (posto: PostoResponse): PostoFormData => ({
  nomeFantasia: posto.nomeFantasia,
  razaoSocial: posto.razaoSocial ?? "",
  cnpj: posto.cnpj ? formatarCnpj(posto.cnpj) : "",
  rede: posto.rede ?? "",
  bandeira: posto.bandeira ?? "",
  telefone: posto.telefone ? formatarTelefone(posto.telefone) : "",
  email: posto.email ?? "",
  conveniado: posto.conveniado,
  endereco: toEnderecoFormulario(posto.endereco),
});

// Um formulário para criar (/postos/novo) e editar (/postos/:id): na edição, carrega o posto.
const usePostoFormViewModel = (): PostoFormViewModel => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const postoId = id ?? null;
  const posto = usePosto(postoId);
  const salvarPosto = useSalvarPosto();

  const formulario = useMemo(() => (posto.data ? toFormulario(posto.data) : undefined), [posto.data]);

  const { control, handleSubmit } = useForm<PostoFormData>({
    resolver: zodResolver(postoSchema),
    defaultValues: FORMULARIO_VAZIO,
    values: formulario,
    resetOptions: { keepDirtyValues: true },
  });

  const onSubmit = handleSubmit((dados) => {
    salvarPosto.mutate(
      { postoId, enderecoIdAtual: posto.data?.enderecoId ?? null, dados },
      {
        onSuccess: (salvo) => {
          showSuccessToast(postoId ? `${salvo.nomeFantasia} atualizado.` : `${salvo.nomeFantasia} cadastrado.`);
          navigate(ROUTES.postos);
        },
      },
    );
  });

  return {
    titulo: postoId ? (posto.data?.nomeFantasia ?? "Editar posto") : "Novo posto",
    subtitulo: "Aparece para os motoristas de todas as empresas no abastecimento.",
    textoSalvar: postoId ? "Salvar alterações" : "Cadastrar posto",
    control,
    ufs: UFS,
    isCarregando: postoId !== null && posto.isLoading,
    isSubmitting: salvarPosto.isPending,
    onCancelar: () => navigate(ROUTES.postos),
    onSubmit: () => void onSubmit(),
  };
};

/**
 * EXPORTS
 */
export type { PostoFormViewModel };
export { usePostoFormViewModel };
