/**
 * IMPORTS
 */
import type { IViagensRepository } from "@/modules/viagens/domain/repositories/viagens-repository";
import { type DocumentoEntrada, montarDocumento } from "@/modules/viagens/domain/rules/montar-documento";
import { AppError, UnexpectedError } from "@/shared/domain/errors";
import type { ViagemComParadasResponse } from "@/shared/interfaces/http/viagens/viagem";
import { lerCoordenadas } from "@/shared/utils/coordenadas";

type DocumentoDaNovaViagem = DocumentoEntrada & {
  /** Posição da entrega na lista (0 = primeira); null = documento da viagem toda. */
  posicaoDaParada: number | null;
};

/** O que o formulário entrega (campo vazio = sem valor; coordenadas como "latitude, longitude"). */
type CriarViagemEntrada = {
  motoristaId: string;
  veiculoId: string;
  codigoManifesto: string;
  origem: string;
  destino: string;
  odometroInicio: string;
  coordenadasInicio: string;
  paradas: { cliente: string; endereco: string; coordenadas: string }[];
  documentos: DocumentoDaNovaViagem[];
};

type ViagemCriada = {
  viagem: ViagemComParadasResponse;
  /** Mensagens dos documentos que não subiram: a viagem existe e eles podem ser anexados de novo. */
  falhasDosDocumentos: string[];
};

const textoOuNull = (valor: string) => (valor.trim() === "" ? null : valor.trim());

const pontoOuVazio = (coordenadas: string) => lerCoordenadas(coordenadas) ?? { latitude: null, longitude: null };

/**
 * Cria a viagem começando agora, já com as entregas, e depois anexa os documentos um a um. A viagem
 * e as entregas são gravadas juntas; um documento que falha não desfaz a viagem: volta na lista de
 * falhas para o gestor anexar de novo.
 */
class CriarViagemService {
  constructor(private readonly viagensRepository: IViagensRepository) {}

  async execute(entrada: CriarViagemEntrada): Promise<ViagemCriada> {
    try {
      const inicio = pontoOuVazio(entrada.coordenadasInicio);
      const viagem = await this.viagensRepository.criar({
        motoristaId: entrada.motoristaId,
        veiculoId: entrada.veiculoId,
        codigoManifesto: textoOuNull(entrada.codigoManifesto),
        origem: textoOuNull(entrada.origem),
        destino: textoOuNull(entrada.destino),
        inicioEm: new Date().toISOString(),
        odometroInicio: entrada.odometroInicio === "" ? null : Number(entrada.odometroInicio),
        latitudeInicio: inicio.latitude,
        longitudeInicio: inicio.longitude,
        paradas: entrada.paradas.map((parada) => ({
          cliente: parada.cliente.trim(),
          endereco: textoOuNull(parada.endereco),
          ...pontoOuVazio(parada.coordenadas),
        })),
      });

      return { viagem, falhasDosDocumentos: await this.anexarDocumentos(viagem, entrada.documentos) };
    } catch (error) {
      throw error instanceof AppError ? error : new UnexpectedError();
    }
  }

  // Em sequência: são poucos, e PDFs grandes em paralelo disputariam a mesma conexão.
  private async anexarDocumentos(
    viagem: ViagemComParadasResponse,
    documentos: DocumentoDaNovaViagem[],
  ): Promise<string[]> {
    const falhas: string[] = [];
    for (const { posicaoDaParada, ...documento } of documentos) {
      const parada = posicaoDaParada === null ? null : viagem.paradas[posicaoDaParada];
      try {
        await this.viagensRepository.anexarDocumento(montarDocumento(viagem.id, parada?.id ?? null, documento));
      } catch (error) {
        falhas.push(error instanceof AppError ? error.message : new UnexpectedError().message);
      }
    }
    return falhas;
  }
}

/**
 * EXPORTS
 */
export type { CriarViagemEntrada, ViagemCriada };
export { CriarViagemService };
