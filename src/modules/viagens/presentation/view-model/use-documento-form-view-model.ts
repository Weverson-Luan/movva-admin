/**
 * IMPORTS
 */
import { zodResolver } from "@hookform/resolvers/zod";
import { type Control, type UseFormSetError, useForm, useWatch } from "react-hook-form";
import {
  type DocumentoViagemFormData,
  documentoViagemSchema,
} from "@/modules/viagens/presentation/schemas/documento-viagem.schema";
import { type OpcaoSelecao, TIPOS_DOCUMENTO } from "@/modules/viagens/presentation/view-model/opcoes-viagem";

type DocumentoFormViewModel = {
  control: Control<DocumentoViagemFormData>;
  tipos: OpcaoSelecao[];
  entregas: OpcaoSelecao[];
  /** O MDF-e é sempre da viagem toda: sem escolha de entrega. */
  isEscolhendoEntrega: boolean;
  /** "Outro" não tem chave de acesso; no lugar, diz o que é. */
  isDocumentoFiscal: boolean;
  onSubmit: () => void;
};

type DocumentoFormParams = {
  entregas: OpcaoSelecao[];
  /** Recebe o documento já validado; `limpar` prepara o formulário para o próximo. */
  onEnviar: (
    documento: DocumentoViagemFormData,
    acoes: { limpar: () => void; setError: UseFormSetError<DocumentoViagemFormData> },
  ) => void;
};

const FORMULARIO_VAZIO: DocumentoViagemFormData = {
  tipo: "mdfe",
  paradaId: "",
  numero: "",
  chave: "",
  descricao: "",
  arquivo: null,
};

/** Trocar o tipo esconde campos já preenchidos: o que não aparece na tela não é enviado. */
const semCamposOcultos = (documento: DocumentoViagemFormData): DocumentoViagemFormData => ({
  ...documento,
  paradaId: documento.tipo === "mdfe" ? "" : documento.paradaId,
  chave: documento.tipo === "outro" ? "" : documento.chave,
  descricao: documento.tipo === "outro" ? documento.descricao : "",
});

// O formulário de documento, igual ao montar a viagem e no detalhe dela.
const useDocumentoFormViewModel = ({ entregas, onEnviar }: DocumentoFormParams) => {
  const { control, handleSubmit, reset, setError, formState } = useForm<DocumentoViagemFormData>({
    resolver: zodResolver(documentoViagemSchema),
    defaultValues: FORMULARIO_VAZIO,
  });
  const tipo = useWatch({ control, name: "tipo" });

  const onSubmit = handleSubmit((documento) =>
    onEnviar(semCamposOcultos(documento), { limpar: () => reset(FORMULARIO_VAZIO), setError }),
  );

  const formulario: DocumentoFormViewModel = {
    control,
    tipos: TIPOS_DOCUMENTO,
    entregas,
    isEscolhendoEntrega: tipo !== "mdfe" && entregas.length > 0,
    isDocumentoFiscal: tipo !== "outro",
    onSubmit: () => void onSubmit(),
  };

  /** `isPreenchido`: começou a preencher e ainda não enviou. */
  return { formulario, isPreenchido: formState.isDirty };
};

/**
 * EXPORTS
 */
export type { DocumentoFormViewModel };
export { useDocumentoFormViewModel };
