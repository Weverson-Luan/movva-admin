/**
 * IMPORTS
 */
import { LogOut } from "lucide-react";
import type { UserMenuProps } from "./interface";
import { UserAvatar } from "./user-avatar";
import { userMenuVariants } from "./user-menu.variants";

// Usuário logado: foto (clicável para trocar), nome, empresa e botão de sair.
const UserMenu = ({
  usuarioNome,
  usuarioDetalhe,
  usuarioFoto,
  isEnviandoFoto,
  onSelecionarFoto,
  isSaindo,
  onSair,
}: UserMenuProps) => {
  const styles = userMenuVariants();

  return (
    <div className={styles.root()}>
      <UserAvatar
        usuarioNome={usuarioNome}
        usuarioFoto={usuarioFoto}
        isEnviandoFoto={isEnviandoFoto}
        onSelecionarFoto={onSelecionarFoto}
      />
      <div className={styles.userInfo()}>
        <p className={styles.userName()}>{usuarioNome}</p>
        <p className={styles.userDetail()}>{usuarioDetalhe}</p>
      </div>
      <button
        type="button"
        className={styles.logout()}
        onClick={onSair}
        disabled={isSaindo}
        aria-label="Sair"
        title="Sair"
      >
        <LogOut size={18} aria-hidden />
      </button>
    </div>
  );
};

/**
 * EXPORTS
 */
export { UserMenu };
