/**
 * IMPORTS
 */
import { useState } from "react";
import { useNavigate } from "react-router";
import { useSair } from "@/modules/auth/presentation/hooks/use-sair";
import { useAtualizarFotoPerfil } from "@/modules/perfil/presentation/hooks/use-atualizar-foto-perfil";
import { useBrand } from "@/shared/brand/use-brand";
import { useColorModeStore } from "@/shared/data/store/color-mode/color-mode-store";
import { useSessionStore } from "@/shared/data/store/session/session-store";
import { MENU_ITEMS, type MenuItem, ROUTES } from "@/shared/presentation/routes/routes";

type AdminLayoutViewModel = {
  appName: string;
  menuItems: MenuItem[];
  usuarioNome: string;
  usuarioDetalhe: string;
  usuarioFoto: string | null;
  isEnviandoFoto: boolean;
  onSelecionarFoto: (arquivo: File) => void;
  isModoEscuro: boolean;
  onAlternarModo: () => void;
  isSaindo: boolean;
  /** Abre a confirmação; a saída só acontece em `onConfirmarSaida`. */
  onSair: () => void;
  isConfirmandoSaida: boolean;
  onConfirmarSaida: () => void;
  onCancelarSaida: () => void;
};

const useAdminLayoutViewModel = (): AdminLayoutViewModel => {
  const { displayName } = useBrand();
  const usuario = useSessionStore((state) => state.usuario);
  const tokenRenovacao = useSessionStore((state) => state.tokenRenovacao);
  const { modo, alternarModo } = useColorModeStore();
  const sair = useSair();
  const atualizarFoto = useAtualizarFotoPerfil();
  const navigate = useNavigate();
  const [isConfirmandoSaida, setIsConfirmandoSaida] = useState(false);

  // Empresa (nome fantasia, se houver) ou o perfil, para admin sem empresa.
  const empresa = usuario?.empresa;
  const usuarioDetalhe = empresa ? (empresa.nomeFantasia ?? empresa.razaoSocial) : (usuario?.perfil.nome ?? "");

  return {
    appName: displayName,
    menuItems: MENU_ITEMS,
    usuarioNome: usuario?.nome ?? "",
    usuarioDetalhe,
    usuarioFoto: usuario?.foto ?? null,
    isEnviandoFoto: atualizarFoto.isPending,
    onSelecionarFoto: (arquivo) => atualizarFoto.mutate(arquivo),
    isModoEscuro: modo === "dark",
    onAlternarModo: alternarModo,
    isSaindo: sair.isPending,
    onSair: () => setIsConfirmandoSaida(true),
    isConfirmandoSaida,
    onCancelarSaida: () => setIsConfirmandoSaida(false),
    // O hook já limpou sessão, storage e cache; aqui só leva ao login, sem "voltar para" a última tela.
    onConfirmarSaida: () =>
      sair.mutate(tokenRenovacao, {
        onSettled: () => {
          setIsConfirmandoSaida(false);
          navigate(ROUTES.login, { replace: true });
        },
      }),
  };
};

/**
 * EXPORTS
 */
export type { AdminLayoutViewModel };
export { useAdminLayoutViewModel };
