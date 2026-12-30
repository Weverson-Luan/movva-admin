/**
 * IMPORTS
 */
import type { PaginacaoRequest } from "@/shared/interfaces/http/api-response";

/** Viagem como a API devolve (contrato `Viagem`); só os campos que o painel usa. */
type ViagemResponse = {
  id: string;
  empresaId: string;
  motoristaId: string;
  nomeMotorista: string;
  veiculoId: string;
  /** Sem máscara. */
  placaVeiculo: string;
  codigoManifesto: string | null;
  origem: string | null;
  destino: string | null;
  inicioEm: string;
  /** null = em andamento. */
  fimEm: string | null;
  emAndamento: boolean;
  /** Em km. */
  odometroInicio: number | null;
  /** Em km. */
  odometroFim: number | null;
  latitudeInicio: number | null;
  longitudeInicio: number | null;
};

/** Entrega num cliente (contrato `ParadaViagem`). */
type ParadaViagemResponse = {
  id: string;
  /** Posição na sequência da viagem (1, 2, 3...). */
  ordem: number;
  cliente: string;
  endereco: string | null;
  latitude: number | null;
  longitude: number | null;
  situacao: "pendente" | "entregue";
  entregueEm: string | null;
  fotoComprovanteUrl: string | null;
  observacaoEntrega: string | null;
};

type TipoDocumentoViagem = "mdfe" | "cte" | "nfe" | "outro";

/** Documento da viagem (contrato `DocumentoViagem`). */
type DocumentoViagemResponse = {
  id: string;
  /** Entrega a que pertence; null = da viagem toda. */
  paradaId: string | null;
  tipo: TipoDocumentoViagem;
  numero: string | null;
  /** Chave de acesso, 44 dígitos. */
  chave: string | null;
  descricao: string | null;
  arquivoUrl: string | null;
};

/** Resposta de POST /viagens e GET /viagens/:id (contrato `ViagemComParadas`). */
type ViagemComParadasResponse = ViagemResponse & {
  /** Em ordem (`ordem` crescente). */
  paradas: ParadaViagemResponse[];
  documentos: DocumentoViagemResponse[];
};

/** Query de GET /viagens. `empresaId` só para o admin; o gestor usa a própria. */
type ListarViagensRequest = PaginacaoRequest & {
  empresaId?: string;
  emAndamento?: boolean;
};

type ParadaDaNovaViagemRequest = {
  cliente: string;
  endereco: string | null;
  latitude: number | null;
  longitude: number | null;
};

/** Corpo de POST /viagens: a viagem nasce em andamento, com as paradas na ordem das entregas. */
type CriarViagemRequest = {
  motoristaId: string;
  veiculoId: string;
  codigoManifesto: string | null;
  origem: string | null;
  destino: string | null;
  inicioEm: string;
  odometroInicio: number | null;
  latitudeInicio: number | null;
  longitudeInicio: number | null;
  paradas: ParadaDaNovaViagemRequest[];
};

/** POST /viagens/:id/documentos (multipart): `documento` com o JSON e `arquivo` com o PDF. */
type AnexarDocumentoViagemRequest = {
  viagemId: string;
  documento: {
    tipo: TipoDocumentoViagem;
    paradaId: string | null;
    numero: string | null;
    chave: string | null;
    descricao: string | null;
  };
  arquivo: File | null;
};

/**
 * EXPORTS
 */
export type {
  AnexarDocumentoViagemRequest,
  CriarViagemRequest,
  DocumentoViagemResponse,
  ListarViagensRequest,
  ParadaDaNovaViagemRequest,
  ParadaViagemResponse,
  TipoDocumentoViagem,
  ViagemComParadasResponse,
  ViagemResponse,
};
