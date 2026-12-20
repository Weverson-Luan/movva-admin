/**
 * IMPORTS
 */
import { create } from "zustand";
import type { ColorMode } from "@/shared/brand/brand";

// Mesma chave que o script do index.html lê antes de pintar (vite.config.ts).
const STORAGE_KEY = __COLOR_MODE_STORAGE_KEY__;
const MEDIA_MODO_CLARO = "(prefers-color-scheme: light)";

type ColorModeState = {
  modo: ColorMode;
  alternarModo: () => void;
};

const lerEscolhaSalva = (): ColorMode | null => {
  const salvo = localStorage.getItem(STORAGE_KEY);
  return salvo === "light" || salvo === "dark" ? salvo : null;
};

const modoDoSistema = (): ColorMode => (window.matchMedia(MEDIA_MODO_CLARO).matches ? "light" : "dark");

const aplicarNoDocumento = (modo: ColorMode) => {
  document.documentElement.dataset.theme = modo;
};

// Começa na escolha salva do gestor; sem escolha, segue o sistema.
const useColorModeStore = create<ColorModeState>()((set, get) => ({
  modo: lerEscolhaSalva() ?? modoDoSistema(),
  alternarModo: () => {
    const modo: ColorMode = get().modo === "dark" ? "light" : "dark";
    localStorage.setItem(STORAGE_KEY, modo);
    set({ modo });
  },
}));

useColorModeStore.subscribe(({ modo }) => aplicarNoDocumento(modo));

// Sem escolha manual, acompanha a troca de modo do sistema com o painel aberto.
window.matchMedia(MEDIA_MODO_CLARO).addEventListener("change", () => {
  if (!lerEscolhaSalva()) useColorModeStore.setState({ modo: modoDoSistema() });
});

/**
 * EXPORTS
 */
export type { ColorModeState };
export { useColorModeStore };
