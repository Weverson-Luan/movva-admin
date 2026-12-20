/**
 * IMPORTS
 */
import { Outlet } from "react-router";
import { useAdminLayoutViewModel } from "@/modules/auth/presentation/view-model/use-admin-layout-view-model";
import { ConfirmDialog } from "@/shared/components/ui/confirm-dialog";
import { Sidebar } from "@/shared/components/ui/sidebar";
import { UserMenu } from "@/shared/components/ui/user-menu";

// Moldura da área logada: menu lateral fixo e conteúdo rolando à direita,
// com o usuário logado no canto direito, na linha do título da página.
const AdminLayout = () => {
  const {
    appName,
    menuItems,
    isModoEscuro,
    onAlternarModo,
    isConfirmandoSaida,
    onConfirmarSaida,
    onCancelarSaida,
    ...usuario
  } = useAdminLayoutViewModel();

  return (
    <div className="flex h-full bg-[radial-gradient(80%_60%_at_20%_-10%,color-mix(in_oklab,var(--brand-primary)_12%,transparent),transparent_70%)]">
      <Sidebar
        appName={appName}
        appDescription="Gestão logística"
        items={menuItems}
        isModoEscuro={isModoEscuro}
        onAlternarModo={onAlternarModo}
      />
      <main className="relative flex-1 overflow-y-auto">
        <div className="absolute top-8 right-8">
          <UserMenu {...usuario} />
        </div>
        <Outlet />
      </main>
      <ConfirmDialog
        aberto={isConfirmandoSaida}
        titulo="Sair do painel?"
        descricao="Sua sessão será encerrada neste navegador e você precisará entrar de novo."
        textoConfirmar="Sair"
        tom="danger"
        isConfirmando={usuario.isSaindo}
        onConfirmar={onConfirmarSaida}
        onCancelar={onCancelarSaida}
      />
    </div>
  );
};

/**
 * EXPORTS
 */
export default AdminLayout;
