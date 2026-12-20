/**
 * IMPORTS
 */
import type { LucideIcon } from "lucide-react";
import type { MenuItem, MenuSubItem } from "@/shared/presentation/routes/routes";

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

/**
 * EXPORTS
 */
export type { SidebarGroupProps, SidebarProps };
