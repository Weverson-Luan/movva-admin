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
} as const;

/** Página dentro de um grupo do menu (ex.: Tipos de atividade, em Configurações). */
type MenuSubItem = {
  label: string;
  path: string;
};

/** Item do menu lateral: um link direto ou um grupo que abre as suas páginas. */
type MenuItem =
  { label: string; path: string; icon: LucideIcon } | { label: string; icon: LucideIcon; itens: MenuSubItem[] };

// Itens do menu lateral, na ordem em que aparecem. "Configurações" reúne o que muda o
// comportamento do app (tipos de atividade e, depois, outros cadastros e regras).
const MENU_ITEMS: MenuItem[] = [
  { label: "Dashboard", path: ROUTES.dashboard, icon: LayoutDashboard },
  { label: "Motoristas", path: ROUTES.motoristas, icon: Users },
  {
    label: "Configurações",
    icon: Settings,
    itens: [{ label: "Tipos de atividade", path: ROUTES.tiposAtividades }],
  },
];

/**
 * EXPORTS
 */
export type { MenuItem, MenuSubItem };
export { MENU_ITEMS, ROUTES };
