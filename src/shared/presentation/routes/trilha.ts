/**
 * IMPORTS
 */
import { MENU_ITEMS, type MenuLink, ROUTES } from "./routes";

/** Passo da trilha. Sem `path` não é clicável: um grupo do menu (não tem página) ou a página atual. */
type PassoDaTrilha = {
  label: string;
  path?: string;
};

type PaginaDoMenu = MenuLink & {
  /** Grupo mais próximo no menu (ex.: "Abastecimento" para Postos). */
  grupo?: string;
};

const PAGINAS_DO_MENU: PaginaDoMenu[] = MENU_ITEMS.flatMap((item): PaginaDoMenu[] => {
  if (!("itens" in item)) return [{ label: item.label, path: item.path }];
  return item.itens.flatMap((subItem): PaginaDoMenu[] =>
    "itens" in subItem
      ? subItem.itens.map((link) => ({ ...link, grupo: subItem.label }))
      : [{ ...subItem, grupo: item.label }],
  );
});

const INICIO = PAGINAS_DO_MENU.find((pagina) => pagina.path === ROUTES.dashboard);

/**
 * Caminho até a página atual, tirado do menu: "/postos" → Dashboard › Abastecimento › Postos. Numa
 * página interna ("/postos/novo"), a do menu vira link e `titulo` fecha a trilha. No início (ou fora
 * do menu) não há trilha.
 */
const montarTrilha = (pathname: string, titulo: string): PassoDaTrilha[] => {
  const pagina = PAGINAS_DO_MENU.find(
    ({ path }) => path !== ROUTES.dashboard && (pathname === path || pathname.startsWith(`${path}/`)),
  );
  if (!pagina || !INICIO) return [];

  const passos: PassoDaTrilha[] = [{ label: INICIO.label, path: INICIO.path }];
  if (pagina.grupo) passos.push({ label: pagina.grupo });

  // "/postos/" (com barra no fim) ainda é a própria página do menu.
  const isPaginaDoMenu = pathname.replace(/\/+$/, "") === pagina.path;
  if (isPaginaDoMenu) return [...passos, { label: pagina.label }];
  return [...passos, { label: pagina.label, path: pagina.path }, { label: titulo }];
};

/**
 * EXPORTS
 */
export type { PassoDaTrilha };
export { montarTrilha };
