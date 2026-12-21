/**
 * IMPORTS
 */
import { zodResolver } from "@hookform/resolvers/zod";
import { type Control, useForm, useWatch } from "react-hook-form";
import { useNavigate } from "react-router";
import { useCriarCombustivel } from "@/modules/combustiveis/presentation/hooks/use-criar-combustivel";
import {
  type NovoCombustivelFormData,
  novoCombustivelSchema,
} from "@/modules/combustiveis/presentation/schemas/novo-combustivel.schema";
import { gerarSlug } from "@/shared/domain/rules/gerar-slug";
import { ROUTES } from "@/shared/presentation/routes/routes";
import { showSuccessToast } from "@/shared/utils/toast";

type NovoCombustivelViewModel = {
  titulo: string;
  subtitulo: string;
  control: Control<NovoCombustivelFormData>;
  /** Identificador que será gravado (vem do nome); null enquanto o nome está vazio. */
  identificador: string | null;
  isSubmitting: boolean;
  onCancelar: () => void;
  onSubmit: () => void;
};

const useNovoCombustivelViewModel = (): NovoCombustivelViewModel => {
  const navigate = useNavigate();
  const criarCombustivel = useCriarCombustivel();

  const { control, handleSubmit } = useForm<NovoCombustivelFormData>({
    resolver: zodResolver(novoCombustivelSchema),
    defaultValues: { nome: "", descricao: "", unidade: "L" },
  });

  const nome = useWatch({ control, name: "nome" });
  const identificador = gerarSlug(nome);

  const onSubmit = handleSubmit((dados) => {
    criarCombustivel.mutate(dados, {
      onSuccess: (combustivel) => {
        showSuccessToast(`${combustivel.nome} criado. Já aparece no abastecimento depois que o app sincronizar.`);
        navigate(ROUTES.combustiveis);
      },
    });
  });

  return {
    titulo: "Novo combustível",
    subtitulo: "Aparece para os motoristas de todas as empresas no abastecimento.",
    control,
    identificador: identificador === "" ? null : identificador,
    isSubmitting: criarCombustivel.isPending,
    onCancelar: () => navigate(ROUTES.combustiveis),
    onSubmit: () => void onSubmit(),
  };
};

/**
 * EXPORTS
 */
export type { NovoCombustivelViewModel };
export { useNovoCombustivelViewModel };
