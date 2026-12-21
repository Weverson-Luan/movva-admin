/**
 * IMPORTS
 */
import { createBrowserRouter, Navigate } from "react-router";
import { ROUTES } from "@/shared/presentation/routes/routes";
import GuestOnly from "./guards/guest-only";
import RequireSession from "./guards/require-session";
import AdminLayout from "./layouts/admin-layout";
import CombustiveisRoute from "./routes/combustiveis";
import DashboardRoute from "./routes/dashboard";
import DetalheMotoristaRoute from "./routes/detalhe-motorista";
import EditarPostoRoute from "./routes/editar-posto";
import FormasPagamentoRoute from "./routes/formas-pagamento";
import LoginRoute from "./routes/login";
import MotoristasRoute from "./routes/motoristas";
import NovaFormaPagamentoRoute from "./routes/nova-forma-pagamento";
import NovoCombustivelRoute from "./routes/novo-combustivel";
import NovoMotoristaRoute from "./routes/novo-motorista";
import NovoPostoRoute from "./routes/novo-posto";
import NovoTipoAtividadeRoute from "./routes/novo-tipo-atividade";
import PostosRoute from "./routes/postos";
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
          { path: ROUTES.postos, element: <PostosRoute /> },
          { path: ROUTES.novoPosto, element: <NovoPostoRoute /> },
          { path: ROUTES.editarPosto, element: <EditarPostoRoute /> },
          { path: ROUTES.combustiveis, element: <CombustiveisRoute /> },
          { path: ROUTES.novoCombustivel, element: <NovoCombustivelRoute /> },
          { path: ROUTES.formasPagamento, element: <FormasPagamentoRoute /> },
          { path: ROUTES.novaFormaPagamento, element: <NovaFormaPagamentoRoute /> },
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
