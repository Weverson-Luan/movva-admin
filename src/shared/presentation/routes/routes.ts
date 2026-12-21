/**
 * IMPORTS
 */
import { LayoutDashboard, type LucideIcon, Settings, Users } from "lucide-react";

// Fonte única dos caminhos. Nada de "/..." escrito à mão fora daqui.
const ROUTES = {
  login: "/login",
  dashboard: "/",
  motoristas: "/motoristas",
  novoMotorista: "/motoristas/novo",
  /** Use com `generatePath(ROUTES.detalheMotorista, { id })`. */
  detalheMotorista: "/motoristas/:id",
  tiposAtividades: "/tipos-atividades",
  novoTipoAtividade: "/tipos-atividades/novo",
  postos: "/postos",
  novoPosto: "/postos/novo",
  /** Use com `generatePath(ROUTES.editarPosto, { id })`. */
  editarPosto: "/postos/:id",
  combustiveis: "/combustiveis",
  novoCombustivel: "/combustiveis/novo",
  formasPagamento: "/formas-pagamento",
  novaFormaPagamento: "/formas-pagamento/nova",
} as const;

/** Página dentro de um grupo do menu (ex.: Tipos de atividade, em Configurações). */
type MenuLink = {
  label: string;
  path: string;
};

/** Página dentro de um grupo do menu: um link ou um subgrupo com os seus links (ex.: Abastecimento). */
type MenuSubItem = MenuLink | { label: string; itens: MenuLink[] };

/** Item do menu lateral: um link direto ou um grupo que abre as suas páginas. */
type MenuItem =
  { label: string; path: string; icon: LucideIcon } | { label: string; icon: LucideIcon; itens: MenuSubItem[] };

// Itens do menu lateral, na ordem em que aparecem. "Configurações" reúne os cadastros e regras que mudam
// o app: tipos de atividade e o subgrupo "Abastecimento" (postos, combustíveis, formas de pagamento).
const MENU_ITEMS: MenuItem[] = [
  { label: "Dashboard", path: ROUTES.dashboard, icon: LayoutDashboard },
  { label: "Motoristas", path: ROUTES.motoristas, icon: Users },
  {
    label: "Configurações",
    icon: Settings,
    itens: [
      { label: "Tipos de atividade", path: ROUTES.tiposAtividades },
      {
        label: "Abastecimento",
        itens: [
          { label: "Postos", path: ROUTES.postos },
          { label: "Combustíveis", path: ROUTES.combustiveis },
          { label: "Formas pagamento", path: ROUTES.formasPagamento },
        ],
      },
    ],
  },
];

/**
 * EXPORTS
 */
export type { MenuItem, MenuLink, MenuSubItem };
export { MENU_ITEMS, ROUTES };
