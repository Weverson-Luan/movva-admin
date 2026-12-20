/**
 * IMPORTS
 */
import type { MenuItem } from "@/shared/presentation/routes/routes";

type SidebarProps = {
  appName: string;
  appDescription: string;
  items: MenuItem[];
  isModoEscuro: boolean;
  onAlternarModo: () => void;
};

/**
 * EXPORTS
 */
export type { SidebarProps };
