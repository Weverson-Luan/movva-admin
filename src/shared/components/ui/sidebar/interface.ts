/**
 * IMPORTS
 */
import type { LucideIcon } from "lucide-react";
import type { MenuItem, MenuLink, MenuSubItem } from "@/shared/presentation/routes/routes";

type SidebarProps = {
  appName: string;
  appDescription: string;
  items: MenuItem[];
  isModoEscuro: boolean;
  onAlternarModo: () => void;
};

type SidebarGroupProps = {
  label: string;
  icon: LucideIcon;
  itens: MenuSubItem[];
};

type SidebarSubGroupProps = {
  label: string;
  itens: MenuLink[];
};

/**
 * EXPORTS
 */
export type { SidebarGroupProps, SidebarProps, SidebarSubGroupProps };
