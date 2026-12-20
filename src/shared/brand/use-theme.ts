/**
 * IMPORTS
 */
import { useColorModeStore } from "@/shared/data/store/color-mode/color-mode-store";
import { brand, type Theme } from "./brand";

// Para onde `className` não chega (cor de série do gráfico, ícone em SVG).
// Cores da marca + paleta do modo atual: re-renderiza ao trocar claro/escuro.
const useTheme = (): Theme => {
  const modo = useColorModeStore((state) => state.modo);
  return { ...brand.theme, ...brand.palettes[modo] };
};

/**
 * EXPORTS
 */
export { useTheme };
