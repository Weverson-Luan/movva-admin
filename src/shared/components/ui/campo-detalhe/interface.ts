/**
 * IMPORTS
 */

type CampoDetalheProps = {
  rotulo: string;
  valor: string;
  /** Selo ao lado do valor (ex.: "Vence em 10 dias"). */
  destaque?: { texto: string; tom: "success" | "warning" | "danger" } | null;
};

/**
 * EXPORTS
 */
export type { CampoDetalheProps };
