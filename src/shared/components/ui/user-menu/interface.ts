/**
 * IMPORTS
 */

type UserMenuProps = {
  usuarioNome: string;
  usuarioDetalhe: string;
  /** URL da foto de perfil; sem foto, mostra as iniciais. */
  usuarioFoto: string | null;
  isEnviandoFoto: boolean;
  onSelecionarFoto: (arquivo: File) => void;
  isSaindo: boolean;
  onSair: () => void;
};

type UserAvatarProps = Pick<UserMenuProps, "usuarioNome" | "usuarioFoto" | "isEnviandoFoto" | "onSelecionarFoto">;

/**
 * EXPORTS
 */
export type { UserAvatarProps, UserMenuProps };
