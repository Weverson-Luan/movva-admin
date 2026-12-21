/**
 * IMPORTS
 */
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { NavLink, useLocation } from "react-router";
import type { SidebarSubGroupProps } from "./interface";
import { sidebarGroupVariants, sidebarSubItemVariants } from "./sidebar.variants";

// Subgrupo dentro de um grupo do menu (ex.: Abastecimento em Configurações). Começa aberto
// quando a página atual é uma das suas.
const SidebarSubGroup = ({ label, itens }: SidebarSubGroupProps) => {
  const { pathname } = useLocation();
  const isSubGrupoAtivo = itens.some((item) => pathname.startsWith(item.path));
  const [isAberto, setIsAberto] = useState(isSubGrupoAtivo);
  const styles = sidebarGroupVariants({ open: isAberto });

  return (
    <div>
      <button
        type="button"
        aria-expanded={isAberto}
        onClick={() => setIsAberto((aberto) => !aberto)}
        className={sidebarSubItemVariants({
          state: isSubGrupoAtivo && !isAberto ? "active" : "idle",
          class: "flex w-full items-center",
        })}
      >
        <span className="flex-1 text-left">{label}</span>
        <ChevronDown size={14} className={styles.chevron()} aria-hidden />
      </button>

      {isAberto ? (
        <div className={styles.subItens()}>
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
export { SidebarSubGroup };
