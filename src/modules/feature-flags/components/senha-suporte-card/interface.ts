/**
 * IMPORTS
 */
import type {
  SenhaAtual,
  SenhaSuporteViewModel,
} from "@/modules/feature-flags/presentation/view-model/use-senha-suporte-view-model";

type SenhaSuporteCardProps = Pick<
  SenhaSuporteViewModel,
  | "senhaAtual"
  | "onAlternarSenhaAtual"
  | "onCopiarSenhaAtual"
  | "situacao"
  | "rotuloSalvar"
  | "control"
  | "isSubmitting"
  | "isSenhaVisivel"
  | "onAlternarSenha"
  | "onSubmit"
>;

type SenhaAtualLinhaProps = {
  senhaAtual: SenhaAtual;
  onAlternar: () => void;
  onCopiar: () => void;
};

/**
 * EXPORTS
 */
export type { SenhaAtualLinhaProps, SenhaSuporteCardProps };
