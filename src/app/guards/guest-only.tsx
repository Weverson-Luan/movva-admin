/**
 * IMPORTS
 */
import { Navigate, Outlet } from "react-router";
import { temAcessoAoPainel } from "@/modules/auth/domain/rules/acesso-ao-painel";
import { useSessionStore } from "@/shared/data/store/session/session-store";
import { ROUTES } from "@/shared/presentation/routes/routes";

// Login: quem já está logado vai direto para o dashboard.
const GuestOnly = () => {
  const tokenAcesso = useSessionStore((state) => state.tokenAcesso);
  const perfil = useSessionStore((state) => state.usuario?.perfil.slug);

  if (tokenAcesso && temAcessoAoPainel(perfil)) {
    return <Navigate to={ROUTES.dashboard} replace />;
  }

  return <Outlet />;
};

/**
 * EXPORTS
 */
export default GuestOnly;
