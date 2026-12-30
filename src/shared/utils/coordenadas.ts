/**
 * IMPORTS
 */

/** Ponto marcado pelo aparelho; qualquer um null = sem localização. */
type Coordenadas = {
  latitude: number | null;
  longitude: number | null;
};

/** Busca de um ponto no Google Maps (abre no app ou no navegador). */
const URL_BUSCA_MAPA = "https://www.google.com/maps/search/?api=1&query=";

/** Ponto como texto e o link do mapa; null quando falta latitude ou longitude. */
const montarLocalizacao = ({ latitude, longitude }: Coordenadas) => {
  if (latitude === null || longitude === null) return null;

  const ponto = `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`;
  return { texto: ponto, href: `${URL_BUSCA_MAPA}${latitude},${longitude}` };
};

const LATITUDE_MAXIMA = 90;
const LONGITUDE_MAXIMA = 180;

/** "-19.96780, -44.19830", como o Google Maps copia → ponto; null quando não é um ponto válido. */
const lerCoordenadas = (texto: string): { latitude: number; longitude: number } | null => {
  const partes = /^\s*(-?\d{1,2}(?:\.\d+)?)\s*,\s*(-?\d{1,3}(?:\.\d+)?)\s*$/.exec(texto);
  if (!partes) return null;

  const latitude = Number(partes[1]);
  const longitude = Number(partes[2]);
  if (Math.abs(latitude) > LATITUDE_MAXIMA || Math.abs(longitude) > LONGITUDE_MAXIMA) return null;
  return { latitude, longitude };
};

/**
 * EXPORTS
 */
export type { Coordenadas };
export { lerCoordenadas, montarLocalizacao };
