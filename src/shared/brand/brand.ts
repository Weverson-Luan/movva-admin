/**
 * IMPORTS
 */

// Espelha clients/<cliente>/config.json. Chave nova: todos os config.json + aqui.

/** Cores da marca: iguais no modo claro e no escuro. */
type BrandColors = {
  primaryText: string;
  danger: string;
  warning: string;
  success: string;
  info: string;
  radius: number;
  radiusLg: number;
};

/** Cores que mudam com o modo (claro/escuro): a principal da marca e as neutras. */
type Palette = {
  /** Precisa contrastar com o fundo do modo: uma marca muito escura some no modo escuro. */
  primary: string;
  background: string;
  sidebar: string;
  surface: string;
  border: string;
  /** Contorno da foto (ou das iniciais) de uma pessoa. */
  avatarBorder: string;
  text: string;
  muted: string;
};

type ColorMode = "light" | "dark";

/** Tema completo do modo atual, para onde `className` não chega. */
type Theme = BrandColors & Palette;

type Features = {
  delivery: boolean;
  maintenance: boolean;
  tripDocuments: boolean;
  liveJourney: boolean;
};

type FeatureName = keyof Features;

type AppEnv = "DEV" | "HML" | "PROD";

type Brand = {
  /** Só para identificar (ex.: chave de storage). Nunca para decidir comportamento. */
  client: string;
  displayName: string;
  supportEmail: string;
  appEnv: AppEnv;
  apiUrl: string;
  theme: BrandColors;
  palettes: Record<ColorMode, Palette>;
  features: Features;
};

const brand: Brand = __BRAND__;

/**
 * EXPORTS
 */
export type { AppEnv, Brand, BrandColors, ColorMode, FeatureName, Features, Palette, Theme };
export { brand };
