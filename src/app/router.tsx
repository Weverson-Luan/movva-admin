/**
 * IMPORTS
 */
import { createBrowserRouter, Navigate } from "react-router";
import { ROUTES } from "@/shared/presentation/routes/routes";
import GuestOnly from "./guards/guest-only";
import RequireSession from "./guards/require-session";
import AdminLayout from "./layouts/admin-layout";
import DashboardRoute from "./routes/dashboard";
import DetalheMotoristaRoute from "./routes/detalhe-motorista";
import LoginRoute from "./routes/login";
import MotoristasRoute from "./routes/motoristas";
import NovoMotoristaRoute from "./routes/novo-motorista";
import NovoTipoAtividadeRoute from "./routes/novo-tipo-atividade";
import TiposAtividadesRoute from "./routes/tipos-atividades";

const router = createBrowserRouter([
  {
    element: <GuestOnly />,
    children: [{ path: ROUTES.login, element: <LoginRoute /> }],
  },
  {
    element: <RequireSession />,
    children: [
      {
        element: <AdminLayout />,
        children: [
          { path: ROUTES.dashboard, element: <DashboardRoute /> },
          { path: ROUTES.motoristas, element: <MotoristasRoute /> },
          { path: ROUTES.novoMotorista, element: <NovoMotoristaRoute /> },
          { path: ROUTES.detalheMotorista, element: <DetalheMotoristaRoute /> },
          { path: ROUTES.tiposAtividades, element: <TiposAtividadesRoute /> },
          { path: ROUTES.novoTipoAtividade, element: <NovoTipoAtividadeRoute /> },
        ],
      },
    ],
  },
  { path: "*", element: <Navigate to={ROUTES.dashboard} replace /> },
]);

/**
 * EXPORTS
 */
export { router };
