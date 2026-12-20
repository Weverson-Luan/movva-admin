/**
 * IMPORTS
 */
import { Eye, EyeOff, LockKeyhole, ShieldCheck, Truck, UserRound } from "lucide-react";
import type { FC, FormEvent } from "react";
import type { LoginViewModel } from "@/modules/auth/presentation/view-model/use-login-view-model";
import { Button } from "@/shared/components/ui/button";
import { InputControlled } from "@/shared/components/ui/input/input-controlled";

const DESTAQUES = [
  "Indicadores da operação em tempo real",
  "Jornadas, viagens e conformidade num só lugar",
  "Acesso exclusivo para gestores e administradores",
];

const PainelMarca = ({ appName }: { appName: string }) => {
  return (
    <section className="relative hidden flex-1 flex-col justify-between overflow-hidden border-r border-border bg-sidebar p-12 lg:flex">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_20%_10%,color-mix(in_oklab,var(--brand-primary)_28%,transparent),transparent_70%),radial-gradient(50%_40%_at_90%_90%,color-mix(in_oklab,var(--brand-info)_14%,transparent),transparent_70%)]" />

      <div className="relative flex items-center gap-3">
        <span className="flex size-11 items-center justify-center rounded-brand bg-primary text-primary-text shadow-[0_0_32px_-4px_var(--brand-primary)]">
          <Truck size={22} aria-hidden />
        </span>
        <div>
          <p className="font-semibold text-text">{appName}</p>
          <p className="text-xs text-muted">Gestão logística</p>
        </div>
      </div>

      <div className="relative max-w-md">
        <h2 className="text-4xl font-semibold leading-tight tracking-tight text-text">
          Sua operação sob controle, do pátio à estrada.
        </h2>
        <ul className="mt-8 flex flex-col gap-4">
          {DESTAQUES.map((destaque) => (
            <li key={destaque} className="flex items-center gap-3 text-sm text-muted">
              <ShieldCheck size={18} className="shrink-0 text-primary" aria-hidden />
              {destaque}
            </li>
          ))}
        </ul>
      </div>

      <p className="relative text-xs text-muted">
        © {new Date().getFullYear()} {appName}
      </p>
    </section>
  );
};

const LoginView: FC<LoginViewModel> = ({
  appName,
  supportEmail,
  control,
  isSubmitting,
  avisoSessaoEncerrada,
  isSenhaVisivel,
  onAlternarSenha,
  onSubmit,
}) => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <main className="flex min-h-full">
      <PainelMarca appName={appName} />

      <section className="flex flex-1 items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-sm">
          <h1 className="text-2xl font-semibold tracking-tight text-text">Entrar no painel</h1>
          <p className="mt-2 text-sm text-muted">Use o usuário e a senha de gestor ou administrador.</p>

          {avisoSessaoEncerrada ? (
            <p role="alert" className="mt-6 rounded-brand border border-warning/40 bg-warning/10 p-3 text-sm text-text">
              {avisoSessaoEncerrada}
            </p>
          ) : null}

          <form className="mt-8 flex flex-col gap-5" onSubmit={handleSubmit} noValidate>
            <InputControlled
              control={control}
              name="usuario"
              label="Usuário"
              placeholder="seu.usuario"
              autoComplete="username"
              autoCapitalize="none"
              autoFocus
              icon={<UserRound size={18} aria-hidden />}
            />
            <InputControlled
              control={control}
              name="senha"
              label="Senha"
              placeholder="••••••••"
              type={isSenhaVisivel ? "text" : "password"}
              autoComplete="current-password"
              icon={<LockKeyhole size={18} aria-hidden />}
              trailing={
                <button
                  type="button"
                  onClick={onAlternarSenha}
                  className="text-muted transition-colors hover:text-text"
                  aria-label={isSenhaVisivel ? "Esconder senha" : "Mostrar senha"}
                >
                  {isSenhaVisivel ? <EyeOff size={18} aria-hidden /> : <Eye size={18} aria-hidden />}
                </button>
              }
            />

            <Button type="submit" size="lg" className="mt-2 w-full" isLoading={isSubmitting}>
              Entrar
            </Button>
          </form>

          <p className="mt-8 text-center text-xs text-muted">
            Problemas para acessar?{" "}
            <a href={`mailto:${supportEmail}`} className="font-medium text-primary hover:underline">
              {supportEmail}
            </a>
          </p>
        </div>
      </section>
    </main>
  );
};

/**
 * EXPORTS
 */
export default LoginView;
