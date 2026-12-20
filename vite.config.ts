/**
 * IMPORTS
 */
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

// Um build por cliente: `CLIENT=<slug>` escolhe clients/<slug>/config.json e
// `APP_ENV` (DEV | HML | PROD) escolhe a base da API. Nunca NODE_ENV.
const client = process.env.CLIENT ?? "movva";
const appEnv = process.env.APP_ENV ?? "DEV";

const config = JSON.parse(readFileSync(path.resolve(__dirname, `clients/${client}/config.json`), "utf-8"));

if (!config.api?.[appEnv]) {
  throw new Error(`clients/${client}/config.json não tem api.${appEnv}`);
}

// Ícone da aba (e do atalho no celular): clients/<cliente>/favicon.png, PNG quadrado de 256 px.
const faviconPath = path.resolve(__dirname, `clients/${client}/favicon.png`);

if (!existsSync(faviconPath)) {
  throw new Error(`clients/${client}/favicon.png não existe (PNG quadrado, 256 px)`);
}

const FAVICON_URL = "/favicon.png";

// Tudo que o app lê em runtime (tipo `Brand` em src/shared/brand/brand.ts).
const brand = {
  client: config.slug,
  displayName: config.name,
  supportEmail: config.supportEmail,
  appEnv,
  apiUrl: config.api[appEnv],
  theme: config.theme,
  palettes: config.palettes,
  features: config.features,
};

// Chave do localStorage com o modo escolhido pelo gestor (lida também em src/shared/data/store/color-mode).
const colorModeStorageKey = `${brand.client}:modo-cor`;

// camelCase → kebab-case: `primaryText` → `primary-text`.
const toKebab = (value: string) => value.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

const toCssVariables = (values: Record<string, string | number>) =>
  Object.entries(values)
    .map(([key, value]) => `--brand-${toKebab(key)}:${typeof value === "number" ? `${value}px` : value};`)
    .join("");

// Tema do cliente vira CSS variables no <head> já no HTML: cores da marca + paleta escura no :root,
// paleta clara em [data-theme=light]. O script escolhe o modo antes de pintar (sem piscar):
// a escolha salva do gestor ou, sem escolha, o modo do sistema.
const brandHtml = (): Plugin => ({
  name: "brand-html",
  transformIndexHtml: (html) => {
    const style =
      `:root{${toCssVariables(brand.theme)}${toCssVariables(brand.palettes.dark)}color-scheme:dark;}` +
      `:root[data-theme="light"]{${toCssVariables(brand.palettes.light)}color-scheme:light;}`;
    const script =
      `(function(){var s=null;try{s=localStorage.getItem(${JSON.stringify(colorModeStorageKey)})}catch(e){}` +
      `var m=s==="light"||s==="dark"?s:(matchMedia("(prefers-color-scheme: light)").matches?"light":"dark");` +
      `document.documentElement.dataset.theme=m;})();`;

    const icons =
      `<link rel="icon" type="image/png" href="${FAVICON_URL}" />` +
      `<link rel="apple-touch-icon" href="${FAVICON_URL}" />`;

    return html
      .replace("%BRAND_NAME%", brand.displayName)
      .replace("</head>", `${icons}<style id="brand-theme">${style}</style><script>${script}</script></head>`);
  },
  // Dev: o favicon do cliente é servido direto da pasta dele.
  configureServer: (server) => {
    server.middlewares.use(FAVICON_URL, (_request, response) => {
      response.setHeader("Content-Type", "image/png");
      response.end(readFileSync(faviconPath));
    });
  },
  // Build: o favicon do cliente vai para a raiz de dist/<cliente>.
  generateBundle() {
    this.emitFile({ type: "asset", fileName: "favicon.png", source: readFileSync(faviconPath) });
  },
});

export default defineConfig({
  plugins: [react(), tailwindcss(), brandHtml()],
  define: {
    __BRAND__: JSON.stringify(brand),
    __COLOR_MODE_STORAGE_KEY__: JSON.stringify(colorModeStorageKey),
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    outDir: `dist/${client}`,
    sourcemap: true,
  },
});
