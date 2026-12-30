/**
 * IMPORTS
 */
import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo } from "react";
import { type Control, useForm, useWatch } from "react-hook-form";
import { useNavigate, useParams } from "react-router";
import { podeContarComoDirecao } from "@/modules/tipos-atividades/domain/rules/pode-contar-como-direcao";
import { useSalvarTipoAtividade } from "@/modules/tipos-atividades/presentation/hooks/use-salvar-tipo-atividade";
import { useTipoAtividade } from "@/modules/tipos-atividades/presentation/hooks/use-tipo-atividade";
import {
  type TipoAtividadeFormData,
  tipoAtividadeSchema,
} from "@/modules/tipos-atividades/presentation/schemas/tipo-atividade.schema";
import { gerarSlug } from "@/shared/domain/rules/gerar-slug";
import type { CategoriaTipoAtividade } from "@/shared/interfaces/http/atividades/atividade";
import type { TipoAtividadeDetalheResponse } from "@/shared/interfaces/http/tipos-atividades/tipo-atividade";
import { ROUTES } from "@/shared/presentation/routes/routes";
import { showSuccessToast } from "@/shared/utils/toast";

/** Uma opção de categoria do formulário. */
type OpcaoCategoria = {
  value: CategoriaTipoAtividade;
  label: string;
};

const CATEGORIAS: OpcaoCategoria[] = [
  { value: "trabalho", label: "Trabalho" },
  { value: "descanso", label: "Descanso" },
  { value: "outros", label: "Outros" },
];

type TipoAtividadeFormViewModel = {
  titulo: string;
  subtitulo: string;
  aviso: string;
  textoSalvar: string;
  control: Control<TipoAtividadeFormData>;
  categorias: OpcaoCategoria[];
  /** Na criação vem do nome (null enquanto ele está vazio); na edição é o já gravado. */
  identificador: string | null;
  /** A opção "Conta como direção" só existe para trabalho. */
  isDirecaoVisivel: boolean;
  /** Edição esperando o tipo chegar: o formulário ainda não tem os dados. */
  isCarregando: boolean;
  isSubmitting: boolean;
  onCancelar: () => void;
  onSubmit: () => void;
};

const FORMULARIO_VAZIO: TipoAtividadeFormData = {
  nome: "",
  descricao: "",
  categoria: "trabalho",
  contaComoDirecao: false,
  ordem: "",
};

const toFormulario = (tipo: TipoAtividadeDetalheResponse): TipoAtividadeFormData => ({
  nome: tipo.nome,
  descricao: tipo.descricao ?? "",
  categoria: tipo.categoria,
  contaComoDirecao: tipo.contaComoDirecao,
  ordem: tipo.ordem === null ? "" : String(tipo.ordem),
});

// Um formulário para criar (/tipos-atividades/novo) e editar (/tipos-atividades/:id).
const useTipoAtividadeFormViewModel = (): TipoAtividadeFormViewModel => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const tipoAtividadeId = id ?? null;
  const tipoAtividade = useTipoAtividade(tipoAtividadeId);
  const salvarTipoAtividade = useSalvarTipoAtividade();

  const formulario = useMemo(
    () => (tipoAtividade.data ? toFormulario(tipoAtividade.data) : undefined),
    [tipoAtividade.data],
  );

  const { control, handleSubmit } = useForm<TipoAtividadeFormData>({
    resolver: zodResolver(tipoAtividadeSchema),
    defaultValues: FORMULARIO_VAZIO,
    values: formulario,
    resetOptions: { keepDirtyValues: true },
  });

  const [nome, categoria] = useWatch({ control, name: ["nome", "categoria"] });
  const identificador = tipoAtividadeId ? (tipoAtividade.data?.slug ?? "") : gerarSlug(nome);

  const onSubmit = handleSubmit((dados) => {
    salvarTipoAtividade.mutate(
      { tipoAtividadeId, dados },
      {
        onSuccess: (salvo) => {
          showSuccessToast(
            tipoAtividadeId
              ? `${salvo.nome} atualizada. A mudança chega aos motoristas quando o app sincronizar.`
              : `${salvo.nome} criada. Já aparece para os motoristas depois que o app sincronizar.`,
          );
          navigate(ROUTES.tiposAtividades);
        },
      },
    );
  });

  return {
    titulo: tipoAtividadeId ? (tipoAtividade.data?.nome ?? "Editar tipo de atividade") : "Novo tipo de atividade",
    subtitulo: "Aparece para os motoristas de todas as empresas marcarem.",
    textoSalvar: tipoAtividadeId ? "Salvar alterações" : "Criar tipo de atividade",
    aviso: tipoAtividadeId
      ? "As alterações valem para todas as empresas. O identificador não muda, mesmo com outro nome."
      : "O tipo novo vale para todas as empresas e nasce ligado; cada empresa pode desligá-lo na sua lista. Ele é uma atividade comum: as regras especiais (reconhecimento facial da Disposição, repouso que fecha o dia) continuam só nos tipos do sistema.",
    control,
    categorias: CATEGORIAS,
    identificador: identificador === "" ? null : identificador,
    isDirecaoVisivel: podeContarComoDirecao(categoria),
    isCarregando: tipoAtividadeId !== null && tipoAtividade.isLoading,
    isSubmitting: salvarTipoAtividade.isPending,
    onCancelar: () => navigate(ROUTES.tiposAtividades),
    onSubmit: () => void onSubmit(),
  };
};

/**
 * EXPORTS
 */
export type { OpcaoCategoria, TipoAtividadeFormViewModel };
export { useTipoAtividadeFormViewModel };
