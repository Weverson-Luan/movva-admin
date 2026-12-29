/**
 * IMPORTS
 */
import { zodResolver } from "@hookform/resolvers/zod";
import { type Control, useForm, useWatch } from "react-hook-form";
import { useNavigate } from "react-router";
import { podeContarComoDirecao } from "@/modules/tipos-atividades/domain/rules/pode-contar-como-direcao";
import { useCriarTipoAtividade } from "@/modules/tipos-atividades/presentation/hooks/use-criar-tipo-atividade";
import {
  type NovoTipoAtividadeFormData,
  novoTipoAtividadeSchema,
} from "@/modules/tipos-atividades/presentation/schemas/novo-tipo-atividade.schema";
import { gerarSlug } from "@/shared/domain/rules/gerar-slug";
import type { CategoriaTipoAtividade } from "@/shared/interfaces/http/atividades/atividade";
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

type NovoTipoAtividadeViewModel = {
  titulo: string;
  subtitulo: string;
  aviso: string;
  control: Control<NovoTipoAtividadeFormData>;
  categorias: OpcaoCategoria[];
  /** Identificador que será gravado (vem do nome); null enquanto o nome está vazio. */
  identificador: string | null;
  /** A opção "Conta como direção" só existe para trabalho. */
  isDirecaoVisivel: boolean;
  isSubmitting: boolean;
  onCancelar: () => void;
  onSubmit: () => void;
};

const useNovoTipoAtividadeViewModel = (): NovoTipoAtividadeViewModel => {
  const navigate = useNavigate();
  const criarTipoAtividade = useCriarTipoAtividade();

  const { control, handleSubmit } = useForm<NovoTipoAtividadeFormData>({
    resolver: zodResolver(novoTipoAtividadeSchema),
    defaultValues: { nome: "", descricao: "", categoria: "trabalho", contaComoDirecao: false, ordem: "" },
  });

  const [nome, categoria] = useWatch({ control, name: ["nome", "categoria"] });
  const identificador = gerarSlug(nome);

  const onSubmit = handleSubmit((dados) => {
    criarTipoAtividade.mutate(dados, {
      onSuccess: (tipoAtividade) => {
        showSuccessToast(`${tipoAtividade.nome} criada. Já aparece para os motoristas depois que o app sincronizar.`);
        navigate(ROUTES.tiposAtividades);
      },
    });
  });

  return {
    titulo: "Novo tipo de atividade",
    subtitulo: "Aparece para os motoristas de todas as empresas marcarem.",
    aviso:
      "O tipo novo vale para todas as empresas e nasce ligado; cada empresa pode desligá-lo na sua lista. Ele é uma atividade comum: as regras especiais (reconhecimento facial da Disposição, repouso que fecha o dia) continuam só nos tipos do sistema.",
    control,
    categorias: CATEGORIAS,
    identificador: identificador === "" ? null : identificador,
    isDirecaoVisivel: podeContarComoDirecao(categoria),
    isSubmitting: criarTipoAtividade.isPending,
    onCancelar: () => navigate(ROUTES.tiposAtividades),
    onSubmit: () => void onSubmit(),
  };
};

/**
 * EXPORTS
 */
export type { NovoTipoAtividadeViewModel, OpcaoCategoria };
export { useNovoTipoAtividadeViewModel };
