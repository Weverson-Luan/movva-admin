/**
 * IMPORTS
 */
import { FileWarning, Flag, Fuel, type LucideIcon, PackageCheck, PenLine, Timer, Truck, Wrench } from "lucide-react";
import type {
  AcaoNaLinhaDoTempo,
  AssuntoDoFiltro,
} from "@/modules/dashboard/presentation/view-model/use-linha-do-tempo-view-model";

/** Cor do tema do cliente no selo e no fundo do post. */
type TomDoEvento = "primary" | "info" | "success" | "warning" | "danger";

const ICONE_POR_ACAO: Record<AcaoNaLinhaDoTempo, LucideIcon> = {
  iniciouAtividade: Timer,
  registrouAbastecimento: Fuel,
  assinouJornada: PenLine,
  contestouJornada: FileWarning,
  lancouManutencao: Wrench,
  iniciouViagem: Truck,
  encerrouViagem: Flag,
  registrouEntrega: PackageCheck,
};

const TOM_POR_ACAO: Record<AcaoNaLinhaDoTempo, TomDoEvento> = {
  iniciouAtividade: "info",
  registrouAbastecimento: "primary",
  assinouJornada: "success",
  contestouJornada: "danger",
  lancouManutencao: "warning",
  iniciouViagem: "info",
  encerrouViagem: "success",
  registrouEntrega: "success",
};

/** Selo no canto do post: o assunto em uma palavra. */
const ROTULO_POR_ACAO: Record<AcaoNaLinhaDoTempo, string> = {
  iniciouAtividade: "Atividade",
  registrouAbastecimento: "Abastecimento",
  assinouJornada: "Assinatura",
  contestouJornada: "Contestação",
  lancouManutencao: "Manutenção",
  iniciouViagem: "Viagem",
  encerrouViagem: "Viagem",
  registrouEntrega: "Entrega",
};

/** Opções do filtro, na ordem do select. */
const OPCOES_DO_FILTRO: { value: AssuntoDoFiltro; label: string }[] = [
  { value: "todos", label: "Todos" },
  { value: "atividade", label: "Atividades" },
  { value: "abastecimento", label: "Abastecimentos" },
  { value: "manutencao", label: "Manutenções" },
  { value: "viagem", label: "Viagens" },
  { value: "entrega", label: "Entregas" },
  { value: "assinatura", label: "Assinaturas" },
];

/** Feed vazio: sem filtro, ou nada do assunto entre o que já foi carregado. */
const VAZIO_POR_FILTRO: Record<AssuntoDoFiltro, string> = {
  todos: "Nenhuma movimentação dos motoristas ainda.",
  atividade: "Nenhuma atividade entre as movimentações carregadas.",
  abastecimento: "Nenhum abastecimento entre as movimentações carregadas.",
  manutencao: "Nenhuma manutenção entre as movimentações carregadas.",
  viagem: "Nenhuma viagem entre as movimentações carregadas.",
  entrega: "Nenhuma entrega entre as movimentações carregadas.",
  assinatura: "Nenhuma assinatura entre as movimentações carregadas.",
};

/** Posts fantasma enquanto a primeira página carrega. */
const POSTS_CARREGANDO = 3;

/**
 * EXPORTS
 */
export type { TomDoEvento };
export { ICONE_POR_ACAO, OPCOES_DO_FILTRO, POSTS_CARREGANDO, ROTULO_POR_ACAO, TOM_POR_ACAO, VAZIO_POR_FILTRO };
