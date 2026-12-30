/**
 * IMPORTS
 */
import type { TipoDocumentoViagem, ViagemResponse } from "@/shared/interfaces/http/viagens/viagem";
import { SEM_VALOR } from "@/shared/utils/datas";

type OpcaoSelecao = { value: string; label: string };

/** Andamento de uma viagem ou de uma entrega; o componente do selo dá o texto e a cor. */
type AndamentoViagem = "em-andamento" | "encerrada" | "pendente" | "entregue";

type FiltroAndamento = "todas" | "em-andamento" | "encerradas";

const FILTROS_ANDAMENTO: { value: FiltroAndamento; label: string }[] = [
  { value: "todas", label: "Todas" },
  { value: "em-andamento", label: "Em andamento" },
  { value: "encerradas", label: "Encerradas" },
];

/** Filtro da tela → `emAndamento` da API (sem valor = todas). */
const EM_ANDAMENTO_POR_FILTRO: Record<FiltroAndamento, boolean | undefined> = {
  todas: undefined,
  "em-andamento": true,
  encerradas: false,
};

const TIPO_DOCUMENTO_LABEL: Record<TipoDocumentoViagem, string> = {
  mdfe: "MDF-e",
  cte: "CT-e",
  nfe: "NF-e",
  outro: "Outro",
};

const TIPOS_DOCUMENTO: OpcaoSelecao[] = Object.entries(TIPO_DOCUMENTO_LABEL).map(([value, label]) => ({
  value,
  label,
}));

/** "Betim/MG → Campinas/SP"; sem os dois, o vazio padrão. */
const descreverTrajeto = ({ origem, destino }: Pick<ViagemResponse, "origem" | "destino">) =>
  origem || destino ? `${origem ?? SEM_VALOR} → ${destino ?? SEM_VALOR}` : SEM_VALOR;

/** Linha de um documento, já pronta para exibir (anexado ou ainda por enviar). */
type DocumentoItem = {
  id: string;
  /** "MDF-e 987", "Vale-pedágio"... */
  titulo: string;
  /** "Viagem toda" ou "Entrega 2 · Atacadão". */
  destino: string;
  /** Nome do PDF ou texto do link; null = sem arquivo. */
  textoArquivo: string | null;
  /** Endereço do PDF já enviado. */
  href: string | null;
};

const descreverDocumento = (documento: {
  tipo: TipoDocumentoViagem;
  numero: string | null;
  descricao: string | null;
}) => {
  const nome = documento.tipo === "outro" ? documento.descricao : TIPO_DOCUMENTO_LABEL[documento.tipo];
  return [nome, documento.numero].filter(Boolean).join(" ") || TIPO_DOCUMENTO_LABEL.outro;
};

/**
 * EXPORTS
 */
export type { AndamentoViagem, DocumentoItem, FiltroAndamento, OpcaoSelecao };
export { descreverDocumento, descreverTrajeto, EM_ANDAMENTO_POR_FILTRO, FILTROS_ANDAMENTO, TIPOS_DOCUMENTO };
