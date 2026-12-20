/**
 * IMPORTS
 */
import { Moon, Sun, Truck } from "lucide-react";
import { NavLink } from "react-router";
import { Switch } from "@/shared/components/ui/switch";
import type { SidebarProps } from "./interface";
import { sidebarItemVariants, sidebarVariants } from "./sidebar.variants";

const Sidebar = ({ appName, appDescription, items, isModoEscuro, onAlternarModo }: SidebarProps) => {
  const styles = sidebarVariants();
  const IconeModo = isModoEscuro ? Moon : Sun;

  return (
    <aside className={styles.root()}>
      <div className={styles.brand()}>
        <div className={styles.logo()}>
          <Truck size={20} aria-hidden />
        </div>
        <div>
          <p className={styles.appName()}>{appName}</p>
          <p className={styles.appDescription()}>{appDescription}</p>
        </div>
      </div>

      <nav className={styles.nav()}>
        {items.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            // Só a raiz ("/") precisa de rota exata; os outros itens ficam ativos nas subpáginas
            // (ex.: "Motoristas" em /motoristas/novo).
            end={path === "/"}
            className={({ isActive }) => sidebarItemVariants({ state: isActive ? "active" : "idle" })}
          >
            <Icon size={18} aria-hidden />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className={styles.colorMode()}>
        <IconeModo size={18} className="text-muted" aria-hidden />
        <span className={styles.colorModeLabel()}>Modo escuro</span>
        <Switch checked={isModoEscuro} onCheckedChange={onAlternarModo} label="Modo escuro" />
      </div>
    </aside>
  );
};

/**
 * EXPORTS
 */
export { Sidebar };
