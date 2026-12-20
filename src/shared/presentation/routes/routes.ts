/**
 * IMPORTS
 */
import { LayoutDashboard, type LucideIcon, Users } from "lucide-react";

// Fonte única dos caminhos. Nada de "/..." escrito à mão fora daqui.
const ROUTES = {
  login: "/login",
  dashboard: "/",
  motoristas: "/motoristas",
  novoMotorista: "/motoristas/novo",
  /** Use com `generatePath(ROUTES.detalheMotorista, { id })`. */
  detalheMotorista: "/motoristas/:id",
} as const;

type MenuItem = {
  label: string;
  path: string;
  icon: LucideIcon;
};

// Itens do menu lateral, na ordem em que aparecem.
const MENU_ITEMS: MenuItem[] = [
  { label: "Dashboard", path: ROUTES.dashboard, icon: LayoutDashboard },
  { label: "Motoristas", path: ROUTES.motoristas, icon: Users },
];

/**
 * EXPORTS
 */
export type { MenuItem };
export { MENU_ITEMS, ROUTES };
