/**
 * IMPORTS
 */
import { Navigate, Outlet, useLocation } from "react-router";
import { temAcessoAoPainel } from "@/modules/auth/domain/rules/acesso-ao-painel";
import { useSessionStore } from "@/shared/data/store/session/session-store";
import { ROUTES } from "@/shared/presentation/routes/routes";

// Área logada: sem sessão (ou com perfil sem acesso ao painel) vai para o login,
// guardando a rota pedida para voltar depois de entrar.
const RequireSession = () => {
  const { pathname } = useLocation();
  const tokenAcesso = useSessionStore((state) => state.tokenAcesso);
  const perfil = useSessionStore((state) => state.usuario?.perfil.slug);

  if (!tokenAcesso || !temAcessoAoPainel(perfil)) {
    return <Navigate to={ROUTES.login} replace state={{ origem: pathname }} />;
  }

  return <Outlet />;
};

/**
 * EXPORTS
 */
export default RequireSession;
