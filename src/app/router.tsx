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
import DetalheNotificacaoRoute from "./routes/detalhe-notificacao";
import DetalheViagemRoute from "./routes/detalhe-viagem";
import EditarFornecedorRoute from "./routes/editar-fornecedor";
import EditarFuncionalidadeRoute from "./routes/editar-funcionalidade";
import EditarPostoRoute from "./routes/editar-posto";
import EditarTipoAtividadeRoute from "./routes/editar-tipo-atividade";
import FormasPagamentoRoute from "./routes/formas-pagamento";
import FornecedoresRoute from "./routes/fornecedores";
import FuncionalidadesRoute from "./routes/funcionalidades";
import LoginRoute from "./routes/login";
import MotoristasRoute from "./routes/motoristas";
import MotoristasDaFuncionalidadeRoute from "./routes/motoristas-da-funcionalidade";
import NotificacoesRoute from "./routes/notificacoes";
import NovaFormaPagamentoRoute from "./routes/nova-forma-pagamento";
import NovaFuncionalidadeRoute from "./routes/nova-funcionalidade";
import NovaNotificacaoRoute from "./routes/nova-notificacao";
import NovaViagemRoute from "./routes/nova-viagem";
import NovoCombustivelRoute from "./routes/novo-combustivel";
import NovoFornecedorRoute from "./routes/novo-fornecedor";
import NovoMotoristaRoute from "./routes/novo-motorista";
import NovoPostoRoute from "./routes/novo-posto";
import NovoTipoAtividadeRoute from "./routes/novo-tipo-atividade";
import NovoTipoManutencaoRoute from "./routes/novo-tipo-manutencao";
import PostosRoute from "./routes/postos";
import SenhaSuporteRoute from "./routes/senha-suporte";
import TiposAtividadesRoute from "./routes/tipos-atividades";
import TiposManutencaoRoute from "./routes/tipos-manutencao";
import ViagensRoute from "./routes/viagens";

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
          { path: ROUTES.viagens, element: <ViagensRoute /> },
          { path: ROUTES.novaViagem, element: <NovaViagemRoute /> },
          { path: ROUTES.detalheViagem, element: <DetalheViagemRoute /> },
          { path: ROUTES.tiposAtividades, element: <TiposAtividadesRoute /> },
          { path: ROUTES.novoTipoAtividade, element: <NovoTipoAtividadeRoute /> },
          { path: ROUTES.editarTipoAtividade, element: <EditarTipoAtividadeRoute /> },
          { path: ROUTES.postos, element: <PostosRoute /> },
          { path: ROUTES.novoPosto, element: <NovoPostoRoute /> },
          { path: ROUTES.editarPosto, element: <EditarPostoRoute /> },
          { path: ROUTES.combustiveis, element: <CombustiveisRoute /> },
          { path: ROUTES.novoCombustivel, element: <NovoCombustivelRoute /> },
          { path: ROUTES.formasPagamento, element: <FormasPagamentoRoute /> },
          { path: ROUTES.novaFormaPagamento, element: <NovaFormaPagamentoRoute /> },
          { path: ROUTES.tiposManutencao, element: <TiposManutencaoRoute /> },
          { path: ROUTES.novoTipoManutencao, element: <NovoTipoManutencaoRoute /> },
          { path: ROUTES.fornecedores, element: <FornecedoresRoute /> },
          { path: ROUTES.novoFornecedor, element: <NovoFornecedorRoute /> },
          { path: ROUTES.editarFornecedor, element: <EditarFornecedorRoute /> },
          { path: ROUTES.funcionalidades, element: <FuncionalidadesRoute /> },
          { path: ROUTES.novaFuncionalidade, element: <NovaFuncionalidadeRoute /> },
          { path: ROUTES.editarFuncionalidade, element: <EditarFuncionalidadeRoute /> },
          { path: ROUTES.motoristasDaFuncionalidade, element: <MotoristasDaFuncionalidadeRoute /> },
          { path: ROUTES.senhaSuporte, element: <SenhaSuporteRoute /> },
          { path: ROUTES.notificacoes, element: <NotificacoesRoute /> },
          { path: ROUTES.novaNotificacao, element: <NovaNotificacaoRoute /> },
          { path: ROUTES.detalheNotificacao, element: <DetalheNotificacaoRoute /> },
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
