/**
 * IMPORTS
 */
import { Eye, EyeOff } from "lucide-react";
import type { FormEvent } from "react";
import { Button } from "@/shared/components/ui/button";
import { Card, CardHeader } from "@/shared/components/ui/card";
import { InputControlled } from "@/shared/components/ui/input/input-controlled";
import type { SenhaSuporteCardProps } from "./interface";
import { SenhaAtualLinha } from "./senha-atual-linha";

// Mostra, define ou troca a senha que o suporte digita no app do motorista.
const SenhaSuporteCard = ({
  senhaAtual,
  onAlternarSenhaAtual,
  onCopiarSenhaAtual,
  situacao,
  rotuloSalvar,
  control,
  isSubmitting,
  isSenhaVisivel,
  onAlternarSenha,
  onSubmit,
}: SenhaSuporteCardProps) => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <Card>
      <CardHeader title="Senha da empresa" description={situacao} />
      {senhaAtual ? (
        <SenhaAtualLinha senhaAtual={senhaAtual} onAlternar={onAlternarSenhaAtual} onCopiar={onCopiarSenhaAtual} />
      ) : null}
      <form className="flex flex-col gap-5 md:max-w-md" onSubmit={handleSubmit} noValidate>
        <InputControlled
          control={control}
          name="senha"
          label="Nova senha"
          type={isSenhaVisivel ? "text" : "password"}
          placeholder="Pelo menos 8 caracteres"
          autoComplete="new-password"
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
        <div>
          <Button type="submit" isLoading={isSubmitting}>
            {rotuloSalvar}
          </Button>
        </div>
      </form>
    </Card>
  );
};

/**
 * EXPORTS
 */
export { SenhaSuporteCard };
