/**
 * IMPORTS
 */
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { type Control, useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router";
import { useEntrarPainel } from "@/modules/auth/presentation/hooks/use-entrar-painel";
import { type LoginFormData, loginSchema } from "@/modules/auth/presentation/schemas/login.schema";
import { useBrand } from "@/shared/brand/use-brand";
import { useSessionStore } from "@/shared/data/store/session/session-store";
import { ROUTES } from "@/shared/presentation/routes/routes";

type LoginViewModel = {
  appName: string;
  supportEmail: string;
  control: Control<LoginFormData>;
  isSubmitting: boolean;
  /** Explica por que a sessão caiu (ex.: login em outro aparelho); null quando o usuário saiu por conta própria. */
  avisoSessaoEncerrada: string | null;
  isSenhaVisivel: boolean;
  onAlternarSenha: () => void;
  onSubmit: () => void;
};

// Para onde voltar depois do login: a rota que o guard barrou, ou o dashboard.
const useRotaDeRetorno = (): string => {
  const { state } = useLocation();
  const origem = (state as { origem?: string } | null)?.origem;
  return origem && origem !== ROUTES.login ? origem : ROUTES.dashboard;
};

const useLoginViewModel = (): LoginViewModel => {
  const { displayName, supportEmail } = useBrand();
  const navigate = useNavigate();
  const rotaDeRetorno = useRotaDeRetorno();
  const iniciarSessao = useSessionStore((state) => state.iniciarSessao);
  const motivoEncerramento = useSessionStore((state) => state.motivoEncerramento);
  const entrarPainel = useEntrarPainel();
  const [isSenhaVisivel, setIsSenhaVisivel] = useState(false);

  const { control, handleSubmit } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { usuario: "", senha: "" },
  });

  const onSubmit = handleSubmit((dados) => {
    entrarPainel.mutate(dados, {
      onSuccess: ({ usuario, ...sessao }) => {
        iniciarSessao(sessao, usuario);
        navigate(rotaDeRetorno, { replace: true });
      },
    });
  });

  return {
    appName: displayName,
    supportEmail,
    control,
    isSubmitting: entrarPainel.isPending,
    avisoSessaoEncerrada:
      motivoEncerramento === "sessao-recusada"
        ? "Sua sessão foi encerrada. Isso acontece quando sua conta entra em outro navegador ou aparelho. Entre novamente para continuar."
        : null,
    isSenhaVisivel,
    onAlternarSenha: () => setIsSenhaVisivel((visivel) => !visivel),
    onSubmit: () => void onSubmit(),
  };
};

/**
 * EXPORTS
 */
export type { LoginViewModel };
export { useLoginViewModel };
