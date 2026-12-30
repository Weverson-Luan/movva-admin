/**
 * IMPORTS
 */
import { Copy, Eye, EyeOff } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import type { SenhaAtualLinhaProps } from "./interface";

// Senha cadastrada: mascarada até pedir para ver. Copiar funciona sem mostrar.
const SenhaAtualLinha = ({ senhaAtual, onAlternar, onCopiar }: SenhaAtualLinhaProps) => {
  const { texto, isVisivel, isDisponivel } = senhaAtual;

  return (
    <div className="mb-6 flex flex-col gap-2 md:max-w-md">
      <span className="text-sm font-medium text-text">Senha atual</span>
      <div className="flex flex-wrap items-center gap-2 rounded-brand border border-border px-4 py-3">
        <span className="min-w-0 flex-1 break-all font-mono text-sm text-text">{texto}</span>
        {isDisponivel ? (
          <>
            <Button
              appearance="ghost"
              size="sm"
              onClick={onAlternar}
              aria-label={isVisivel ? "Esconder senha atual" : "Mostrar senha atual"}
            >
              {isVisivel ? <EyeOff size={16} aria-hidden /> : <Eye size={16} aria-hidden />}
            </Button>
            <Button appearance="ghost" size="sm" onClick={onCopiar}>
              <Copy size={16} aria-hidden />
              Copiar
            </Button>
          </>
        ) : null}
      </div>
      {isDisponivel ? null : (
        <p className="text-xs text-muted">Esta senha não pode ser exibida. Salve a senha de novo para vê-la aqui.</p>
      )}
    </div>
  );
};

/**
 * EXPORTS
 */
export { SenhaAtualLinha };
