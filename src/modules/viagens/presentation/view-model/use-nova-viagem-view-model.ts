/**
 * IMPORTS
 */
import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo, useState } from "react";
import { type Control, useFieldArray, useForm, useWatch } from "react-hook-form";
import { generatePath, useNavigate, useSearchParams } from "react-router";
import { useEmpresasAtivas } from "@/modules/empresas/presentation/hooks/use-empresas-ativas";
import { useMotoristasAtivos } from "@/modules/motoristas/presentation/hooks/use-motoristas-ativos";
import { useVeiculosAtivos } from "@/modules/veiculos/presentation/hooks/use-veiculos-ativos";
import { useCriarViagem } from "@/modules/viagens/presentation/hooks/use-criar-viagem";
import type { DocumentoViagemFormData } from "@/modules/viagens/presentation/schemas/documento-viagem.schema";
import { type NovaViagemFormData, novaViagemSchema } from "@/modules/viagens/presentation/schemas/nova-viagem.schema";
import {
  type DocumentoItem,
  descreverDocumento,
  type OpcaoSelecao,
} from "@/modules/viagens/presentation/view-model/opcoes-viagem";
import {
  type DocumentoFormViewModel,
  useDocumentoFormViewModel,
} from "@/modules/viagens/presentation/view-model/use-documento-form-view-model";
import { useFeature } from "@/shared/brand/use-feature";
import { useSessionStore } from "@/shared/data/store/session/session-store";
import { UnprocessableEntityError } from "@/shared/domain/errors";
import { ROUTES } from "@/shared/presentation/routes/routes";
import { formatarQuilometros } from "@/shared/utils/numeros";
import { showErrorToast, showSuccessToast } from "@/shared/utils/toast";

type NovaViagemViewModel = {
  titulo: string;
  subtitulo: string;
  control: Control<NovaViagemFormData>;
  /** Admin (sem empresa na sessão) escolhe a empresa; o gestor usa a própria. */
  isEscolhendoEmpresa: boolean;
  empresas: OpcaoSelecao[];
  motoristas: OpcaoSelecao[];
  veiculos: OpcaoSelecao[];
  placeholderEmpresa: string;
  placeholderMotorista: string;
  placeholderVeiculo: string;
  /** Último odômetro conhecido do veículo escolhido, como dica. */
  placeholderOdometro: string;
  onTrocarEmpresa: () => void;
  isEntregasLigadas: boolean;
  /** Ids das entregas, na ordem da viagem (os campos estão no `control`). */
  entregas: string[];
  onAdicionarEntrega: () => void;
  onRemoverEntrega: (posicao: number) => void;
  onMoverEntrega: (posicao: number, novaPosicao: number) => void;
  isDocumentosLigados: boolean;
  documentoForm: DocumentoFormViewModel;
  documentos: DocumentoItem[];
  onRemoverDocumento: (documentoId: string) => void;
  /** Tentou salvar com um documento preenchido e não adicionado. */
  avisoDocumento: string | null;
  isSubmitting: boolean;
  onCancelar: () => void;
  onSubmit: () => void;
};

/** Documento já conferido, esperando a viagem existir para ser enviado. */
type DocumentoParaEnviar = DocumentoViagemFormData & { id: string };

/** Parâmetro da URL com a empresa que o admin já escolheu na lista. */
const PARAMETRO_EMPRESA = "empresaId";

const ENTREGA_VAZIA = { cliente: "", endereco: "", coordenadas: "" };

const AVISO_DOCUMENTO_PENDENTE =
  "Há um documento preenchido que ainda não foi adicionado. Adicione-o ou limpe os campos.";

const placeholderDaLista = (empresaId: string, isCarregando: boolean, total: number, nome: string) => {
  if (!empresaId) return "Escolha a empresa primeiro";
  if (isCarregando) return "Carregando…";
  return total === 0 ? `Nenhum ${nome} ativo` : `Selecione o ${nome}`;
};

const useNovaViagemViewModel = (): NovaViagemViewModel => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isEntregasLigadas = useFeature("delivery");
  const isDocumentosLigados = useFeature("tripDocuments");
  const criarViagem = useCriarViagem();
  const [documentosParaEnviar, setDocumentosParaEnviar] = useState<DocumentoParaEnviar[]>([]);
  const [isAvisandoDocumento, setIsAvisandoDocumento] = useState(false);

  const empresaDaSessao = useSessionStore((state) => state.usuario?.empresa ?? null);
  const isEscolhendoEmpresa = empresaDaSessao === null;
  const empresasAtivas = useEmpresasAtivas(isEscolhendoEmpresa);

  const { control, handleSubmit, setValue } = useForm<NovaViagemFormData>({
    resolver: zodResolver(novaViagemSchema),
    defaultValues: {
      empresaId: empresaDaSessao?.id ?? searchParams.get(PARAMETRO_EMPRESA) ?? "",
      motoristaId: "",
      veiculoId: "",
      codigoManifesto: "",
      origem: "",
      destino: "",
      odometroInicio: "",
      coordenadasInicio: "",
      paradas: isEntregasLigadas ? [ENTREGA_VAZIA] : [],
    },
  });
  const { fields, append, remove, move } = useFieldArray({ control, name: "paradas" });
  const [empresaId, veiculoId, paradas] = useWatch({ control, name: ["empresaId", "veiculoId", "paradas"] });

  const motoristasAtivos = useMotoristasAtivos(empresaId);
  const veiculosAtivos = useVeiculosAtivos(isEscolhendoEmpresa ? empresaId : undefined, empresaId !== "");

  const empresas = useMemo<OpcaoSelecao[]>(
    () =>
      (empresasAtivas.data ?? []).map((empresa) => ({
        value: empresa.id,
        label: empresa.nomeFantasia ?? empresa.razaoSocial,
      })),
    [empresasAtivas.data],
  );
  const motoristas = useMemo<OpcaoSelecao[]>(
    () => (motoristasAtivos.data ?? []).map(({ id, nome }) => ({ value: id, label: nome })),
    [motoristasAtivos.data],
  );

  const veiculos = useMemo<OpcaoSelecao[]>(
    () =>
      (veiculosAtivos.data ?? []).map(({ id, placa, marca, modelo }) => ({
        value: id,
        label: [placa, [marca, modelo].filter(Boolean).join(" ")].filter(Boolean).join(" · "),
      })),
    [veiculosAtivos.data],
  );

  const nomeDaEntrega = (posicao: number) =>
    [`Entrega ${posicao + 1}`, paradas[posicao]?.cliente.trim()].filter(Boolean).join(" · ");
  const posicaoDaEntrega = (entregaId: string) => fields.findIndex((entrega) => entrega.id === entregaId);

  const documentoForm = useDocumentoFormViewModel({
    entregas: fields.map((entrega, posicao) => ({ value: entrega.id, label: nomeDaEntrega(posicao) })),
    onEnviar: (documento, { limpar, setError }) => {
      if (documento.chave !== "" && documentosParaEnviar.some(({ chave }) => chave === documento.chave)) {
        setError("chave", { message: "Este documento já foi adicionado." });
        return;
      }
      setDocumentosParaEnviar((atuais) => [...atuais, { ...documento, id: `documento-${Date.now()}` }]);
      setIsAvisandoDocumento(false);
      limpar();
    },
  });

  const documentos = documentosParaEnviar.map((documento): DocumentoItem => {
    const posicao = documento.tipo === "mdfe" ? -1 : posicaoDaEntrega(documento.paradaId);
    return {
      id: documento.id,
      titulo: descreverDocumento(documento),
      destino: posicao >= 0 ? nomeDaEntrega(posicao) : "Viagem toda",
      textoArquivo: documento.arquivo?.name ?? null,
      href: null,
    };
  });

  const onSubmit = handleSubmit((dados) => {
    if (documentoForm.isPreenchido) {
      setIsAvisandoDocumento(true);
      return;
    }

    criarViagem.mutate(
      {
        ...dados,
        documentos: documentosParaEnviar.map(({ id: _id, paradaId, ...documento }) => {
          const posicao = posicaoDaEntrega(paradaId);
          return { ...documento, posicaoDaParada: posicao >= 0 ? posicao : null };
        }),
      },
      {
        onSuccess: ({ viagem, falhasDosDocumentos }) => {
          showSuccessToast(
            `Viagem de ${viagem.nomeMotorista} criada. Ela aparece quando o motorista abrir Viagem no app.`,
          );
          if (falhasDosDocumentos.length > 0) {
            showErrorToast(
              new UnprocessableEntityError(
                `${falhasDosDocumentos.length} documento(s) não foram anexados. Anexe de novo nesta tela. ${falhasDosDocumentos[0]}`,
              ),
            );
          }
          navigate(generatePath(ROUTES.detalheViagem, { id: viagem.id }), { replace: true });
        },
      },
    );
  });

  const odometroAtual = veiculosAtivos.data?.find(({ id }) => id === veiculoId)?.odometroAtual ?? null;

  return {
    titulo: "Nova viagem",
    subtitulo: "A viagem começa ao salvar e aparece no app do motorista.",
    control,
    isEscolhendoEmpresa,
    empresas,
    motoristas,
    veiculos,
    placeholderEmpresa: empresasAtivas.isLoading ? "Carregando empresas…" : "Selecione a empresa",
    placeholderMotorista: placeholderDaLista(empresaId, motoristasAtivos.isLoading, motoristas.length, "motorista"),
    placeholderVeiculo: placeholderDaLista(empresaId, veiculosAtivos.isLoading, veiculos.length, "veículo"),
    placeholderOdometro: odometroAtual === null ? "Em km" : `Último: ${formatarQuilometros(odometroAtual)}`,
    // Motorista e veículo são da empresa: trocou a empresa, escolhe de novo.
    onTrocarEmpresa: () => {
      setValue("motoristaId", "");
      setValue("veiculoId", "");
    },
    isEntregasLigadas,
    entregas: fields.map(({ id }) => id),
    onAdicionarEntrega: () => append(ENTREGA_VAZIA),
    onRemoverEntrega: remove,
    onMoverEntrega: move,
    isDocumentosLigados,
    documentoForm: documentoForm.formulario,
    documentos,
    onRemoverDocumento: (documentoId) =>
      setDocumentosParaEnviar((atuais) => atuais.filter(({ id }) => id !== documentoId)),
    avisoDocumento: isAvisandoDocumento && documentoForm.isPreenchido ? AVISO_DOCUMENTO_PENDENTE : null,
    isSubmitting: criarViagem.isPending,
    onCancelar: () => navigate(ROUTES.viagens),
    onSubmit: () => void onSubmit(),
  };
};

/**
 * EXPORTS
 */
export type { NovaViagemViewModel };
export { useNovaViagemViewModel };
