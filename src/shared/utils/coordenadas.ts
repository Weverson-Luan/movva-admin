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

/**
 * EXPORTS
 */
export type { Coordenadas };
export { montarLocalizacao };
