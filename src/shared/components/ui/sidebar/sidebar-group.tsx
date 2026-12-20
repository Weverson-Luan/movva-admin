/**
 * IMPORTS
 */
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { NavLink, useLocation } from "react-router";
import type { SidebarGroupProps } from "./interface";
import { sidebarGroupVariants, sidebarItemVariants, sidebarSubItemVariants } from "./sidebar.variants";

// Grupo do menu (ex.: Configurações): abre e fecha as suas páginas. Começa aberto quando a
// página atual é uma delas, e o título fica marcado enquanto alguma delas está aberta.
const SidebarGroup = ({ label, icon: Icon, itens }: SidebarGroupProps) => {
  const { pathname } = useLocation();
  const isGrupoAtivo = itens.some((item) => pathname.startsWith(item.path));
  const [isAberto, setIsAberto] = useState(isGrupoAtivo);
  const styles = sidebarGroupVariants({ open: isAberto });

  return (
    <div>
      <button
        type="button"
        aria-expanded={isAberto}
        onClick={() => setIsAberto((aberto) => !aberto)}
        className={sidebarItemVariants({ state: isGrupoAtivo && !isAberto ? "active" : "idle", class: "w-full" })}
      >
        <Icon size={18} aria-hidden />
        <span className="flex-1 text-left">{label}</span>
        <ChevronDown size={16} className={styles.chevron()} aria-hidden />
      </button>

      {isAberto ? (
        <div className={styles.itens()}>
          {itens.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => sidebarSubItemVariants({ state: isActive ? "active" : "idle" })}
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      ) : null}
    </div>
  );
};

/**
 * EXPORTS
 */
export { SidebarGroup };
