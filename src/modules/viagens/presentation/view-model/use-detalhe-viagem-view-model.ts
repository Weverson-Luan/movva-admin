/**
 * IMPORTS
 */
import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { useAnexarDocumento } from "@/modules/viagens/presentation/hooks/use-anexar-documento";
import { useCancelarViagem } from "@/modules/viagens/presentation/hooks/use-cancelar-viagem";
import { useExcluirDocumento } from "@/modules/viagens/presentation/hooks/use-excluir-documento";
import { useViagem } from "@/modules/viagens/presentation/hooks/use-viagem";
import {
  type AndamentoViagem,
  type DocumentoItem,
  descreverDocumento,
  descreverTrajeto,
} from "@/modules/viagens/presentation/view-model/opcoes-viagem";
import {
  type DocumentoFormViewModel,
  useDocumentoFormViewModel,
} from "@/modules/viagens/presentation/view-model/use-documento-form-view-model";
import { useFeature } from "@/shared/brand/use-feature";
import type { ParadaViagemResponse, ViagemComParadasResponse } from "@/shared/interfaces/http/viagens/viagem";
import { ROUTES } from "@/shared/presentation/routes/routes";
import { montarLocalizacao } from "@/shared/utils/coordenadas";
import { formatarDataHora, SEM_VALOR } from "@/shared/utils/datas";
import { formatarQuilometros } from "@/shared/utils/numeros";

/** Uma entrega da viagem, já pronta para exibir. */
type EntregaItem = {
  id: string;
  ordem: number;
  cliente: string;
  endereco: string;
  andamento: AndamentoViagem;
  /** "Entregue em 10/05/2028, 14:30" e a observação do motorista; null = pendente. */
  resumoDaEntrega: string | null;
  /** Link do ponto no mapa. */
  hrefMapa: string | null;
  hrefComprovante: string | null;
};

type DetalheViagemViewModel = {
  titulo: string;
  subtitulo: string;
  isLoading: boolean;
  isNaoEncontrada: boolean;
  andamento: AndamentoViagem | null;
  campos: { rotulo: string; valor: string }[];
  isEntregasLigadas: boolean;
  entregas: EntregaItem[];
  isDocumentosLigados: boolean;
  documentos: DocumentoItem[];
  documentoForm: DocumentoFormViewModel;
  isAnexando: boolean;
  /** Viagem em andamento: dá para anexar, excluir documento e cancelar. */
  podeAlterar: boolean;
  exclusao: ConfirmacaoDeAcao;
  onExcluirDocumento: (documentoId: string) => void;
  cancelamento: ConfirmacaoDeAcao;
  onCancelarViagem: () => void;
  onVoltar: () => void;
};

type ConfirmacaoDeAcao = {
  aberto: boolean;
  isConfirmando: boolean;
  onConfirmar: () => void;
  onFechar: () => void;
};

const nomeDaEntrega = ({ ordem, cliente }: ParadaViagemResponse) => `Entrega ${ordem} · ${cliente}`;

const toEntregaItem = (parada: ParadaViagemResponse): EntregaItem => ({
  id: parada.id,
  ordem: parada.ordem,
  cliente: parada.cliente,
  endereco: parada.endereco ?? SEM_VALOR,
  andamento: parada.situacao,
  resumoDaEntrega: parada.entregueEm
    ? [`Entregue em ${formatarDataHora(parada.entregueEm)}`, parada.observacaoEntrega].filter(Boolean).join(" · ")
    : null,
  hrefMapa: montarLocalizacao(parada)?.href ?? null,
  hrefComprovante: parada.fotoComprovanteUrl,
});

const toDocumentos = ({ documentos, paradas }: ViagemComParadasResponse): DocumentoItem[] =>
  documentos.map((documento) => {
    const parada = paradas.find(({ id }) => id === documento.paradaId);
    return {
      id: documento.id,
      titulo: descreverDocumento(documento),
      destino: parada ? nomeDaEntrega(parada) : "Viagem toda",
      textoArquivo: documento.arquivoUrl ? "Abrir PDF" : null,
      href: documento.arquivoUrl,
    };
  });

const toCampos = (viagem: ViagemComParadasResponse) => [
  { rotulo: "Motorista", valor: viagem.nomeMotorista },
  { rotulo: "Veículo", valor: viagem.placaVeiculo },
  { rotulo: "Manifesto", valor: viagem.codigoManifesto ?? SEM_VALOR },
  { rotulo: "Trajeto", valor: descreverTrajeto(viagem) },
  { rotulo: "Início", valor: formatarDataHora(viagem.inicioEm) },
  { rotulo: "Fim", valor: formatarDataHora(viagem.fimEm) },
  {
    rotulo: "Odômetro inicial",
    valor: viagem.odometroInicio === null ? SEM_VALOR : formatarQuilometros(viagem.odometroInicio),
  },
  {
    rotulo: "Odômetro final",
    valor: viagem.odometroFim === null ? SEM_VALOR : formatarQuilometros(viagem.odometroFim),
  },
];

const useDetalheViagemViewModel = (): DetalheViagemViewModel => {
  const navigate = useNavigate();
  const { id: viagemId = "" } = useParams<{ id: string }>();
  const { data: viagem, isLoading, isError } = useViagem(viagemId);
  const anexarDocumento = useAnexarDocumento();
  const excluirDocumento = useExcluirDocumento();
  const cancelarViagem = useCancelarViagem();
  const [documentoParaExcluir, setDocumentoParaExcluir] = useState<string | null>(null);
  const [isConfirmandoCancelamento, setIsConfirmandoCancelamento] = useState(false);

  const documentoForm = useDocumentoFormViewModel({
    entregas: (viagem?.paradas ?? []).map((parada) => ({ value: parada.id, label: nomeDaEntrega(parada) })),
    onEnviar: ({ paradaId, ...documento }, { limpar }) =>
      anexarDocumento.mutate({ viagemId, paradaId: paradaId || null, documento }, { onSuccess: limpar }),
  });

  return {
    titulo: "Detalhe da viagem",
    subtitulo: "Dados, entregas e documentos que o motorista recebe no app.",
    isLoading,
    isNaoEncontrada: isError && !viagem,
    andamento: viagem ? (viagem.emAndamento ? "em-andamento" : "encerrada") : null,
    campos: viagem ? toCampos(viagem) : [],
    isEntregasLigadas: useFeature("delivery"),
    entregas: (viagem?.paradas ?? []).map(toEntregaItem),
    isDocumentosLigados: useFeature("tripDocuments"),
    documentos: viagem ? toDocumentos(viagem) : [],
    documentoForm: documentoForm.formulario,
    isAnexando: anexarDocumento.isPending,
    podeAlterar: viagem?.emAndamento ?? false,
    exclusao: {
      aberto: documentoParaExcluir !== null,
      isConfirmando: excluirDocumento.isPending,
      onConfirmar: () => {
        if (!documentoParaExcluir) return;
        excluirDocumento.mutate(
          { viagemId, documentoId: documentoParaExcluir },
          { onSettled: () => setDocumentoParaExcluir(null) },
        );
      },
      onFechar: () => setDocumentoParaExcluir(null),
    },
    onExcluirDocumento: setDocumentoParaExcluir,
    cancelamento: {
      aberto: isConfirmandoCancelamento,
      isConfirmando: cancelarViagem.isPending,
      onConfirmar: () =>
        cancelarViagem.mutate(viagemId, {
          onSuccess: () => navigate(ROUTES.viagens),
          onError: () => setIsConfirmandoCancelamento(false),
        }),
      onFechar: () => setIsConfirmandoCancelamento(false),
    },
    onCancelarViagem: () => setIsConfirmandoCancelamento(true),
    onVoltar: () => navigate(ROUTES.viagens),
  };
};

/**
 * EXPORTS
 */
export type { DetalheViagemViewModel, EntregaItem };
export { useDetalheViagemViewModel };
