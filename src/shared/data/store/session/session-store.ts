/**
 * IMPORTS
 */
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { brand } from "@/shared/brand/brand";
import type { UsuarioLogadoResponse } from "@/shared/interfaces/http/auth/entrar-painel";
import type { SessaoResponse } from "@/shared/interfaces/http/auth/sessao";

/** Por que a sessão acabou sem o usuário pedir: a API recusou a renovação. */
type MotivoEncerramento = "sessao-recusada";

type SessionState = {
  tokenAcesso: string | null;
  tokenRenovacao: string | null;
  usuario: UsuarioLogadoResponse | null;
  /** Só em memória: a tela de login explica a saída e some no próximo login. */
  motivoEncerramento: MotivoEncerramento | null;
  iniciarSessao: (sessao: SessaoResponse, usuario: UsuarioLogadoResponse) => void;
  atualizarTokens: (sessao: SessaoResponse) => void;
  atualizarUsuario: (usuario: UsuarioLogadoResponse) => void;
  /** Sem motivo quando o próprio usuário sai. */
  encerrarSessao: (motivo?: MotivoEncerramento) => void;
};

const SESSAO_VAZIA = { tokenAcesso: null, tokenRenovacao: null, usuario: null };

// Sessão do gestor no localStorage, com chave por cliente (dois painéis no mesmo domínio não se misturam).
const useSessionStore = create<SessionState>()(
  persist(
    (set) => ({
      ...SESSAO_VAZIA,
      motivoEncerramento: null,
      iniciarSessao: ({ tokenAcesso, tokenRenovacao }, usuario) =>
        set({ tokenAcesso, tokenRenovacao, usuario, motivoEncerramento: null }),
      atualizarTokens: ({ tokenAcesso, tokenRenovacao }) => set({ tokenAcesso, tokenRenovacao }),
      atualizarUsuario: (usuario) => set({ usuario }),
      // Zera o estado e apaga a chave do localStorage (não fica nem a sessão vazia guardada).
      encerrarSessao: (motivo) => {
        set({ ...SESSAO_VAZIA, motivoEncerramento: motivo ?? null });
        useSessionStore.persist.clearStorage();
      },
    }),
    {
      name: `${brand.client}:sessao`,
      storage: createJSONStorage(() => localStorage),
      partialize: ({ tokenAcesso, tokenRenovacao, usuario }) => ({ tokenAcesso, tokenRenovacao, usuario }),
    },
  ),
);

/**
 * EXPORTS
 */
export type { MotivoEncerramento, SessionState };
export { useSessionStore };
