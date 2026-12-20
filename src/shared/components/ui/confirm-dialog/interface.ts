/**
 * IMPORTS
 */
import type { ReactNode } from "react";

type ConfirmDialogProps = {
  aberto: boolean;
  titulo: string;
  descricao: string;
  textoConfirmar: string;
  textoCancelar?: string;
  /** `danger` para ações destrutivas (sair, excluir). */
  tom?: "primary" | "danger";
  isConfirmando?: boolean;
  onConfirmar: () => void;
  onCancelar: () => void;
  /** Conteúdo extra abaixo da descrição (ex.: campo do motivo). */
  children?: ReactNode;
};

/**
 * EXPORTS
 */
export type { ConfirmDialogProps };
