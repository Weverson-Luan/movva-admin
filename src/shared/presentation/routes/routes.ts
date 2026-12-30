/**
 * IMPORTS
 */
import { Bell, LayoutDashboard, type LucideIcon, Route, Settings, Users } from "lucide-react";

// Fonte única dos caminhos. Nada de "/..." escrito à mão fora daqui.
const ROUTES = {
  login: "/login",
  dashboard: "/",
  motoristas: "/motoristas",
  novoMotorista: "/motoristas/novo",
  /** Use com `generatePath(ROUTES.detalheMotorista, { id })`. */
  detalheMotorista: "/motoristas/:id",
  viagens: "/viagens",
  novaViagem: "/viagens/nova",
  /** Use com `generatePath(ROUTES.detalheViagem, { id })`. */
  detalheViagem: "/viagens/:id",
  tiposAtividades: "/tipos-atividades",
  novoTipoAtividade: "/tipos-atividades/novo",
  /** Use com `generatePath(ROUTES.editarTipoAtividade, { id })`. */
  editarTipoAtividade: "/tipos-atividades/:id",
  postos: "/postos",
  novoPosto: "/postos/novo",
  /** Use com `generatePath(ROUTES.editarPosto, { id })`. */
  editarPosto: "/postos/:id",
  combustiveis: "/combustiveis",
  novoCombustivel: "/combustiveis/novo",
  formasPagamento: "/formas-pagamento",
  novaFormaPagamento: "/formas-pagamento/nova",
  tiposManutencao: "/tipos-manutencao",
  novoTipoManutencao: "/tipos-manutencao/novo",
  fornecedores: "/fornecedores",
  novoFornecedor: "/fornecedores/novo",
  /** Use com `generatePath(ROUTES.editarFornecedor, { id })`. */
  editarFornecedor: "/fornecedores/:id",
  /** Feature flags da empresa: o que os motoristas veem no app. */
  funcionalidades: "/funcionalidades",
  novaFuncionalidade: "/funcionalidades/nova",
  /** Use com `generatePath(ROUTES.editarFuncionalidade, { id })`. */
  editarFuncionalidade: "/funcionalidades/:id",
  /** Quem usa a funcionalidade. Use com `generatePath(ROUTES.motoristasDaFuncionalidade, { id })`. */
  motoristasDaFuncionalidade: "/funcionalidades/:id/motoristas",
  /** Senha que o suporte digita no app. Fora de "/funcionalidades" para o menu não marcar os dois itens. */
  senhaSuporte: "/senha-suporte",
  /** O que foi enviado aos motoristas no app. */
  notificacoes: "/notificacoes",
  novaNotificacao: "/notificacoes/nova",
  /** Use com `generatePath(ROUTES.detalheNotificacao, { id })`. */
  detalheNotificacao: "/notificacoes/:id",
} as const;

/** Página dentro de um grupo do menu (ex.: Tipos de atividade, em Configurações). */
type MenuLink = {
  label: string;
  path: string;
};

/** Página dentro de um grupo do menu: um link ou um subgrupo com os seus links (ex.: Abastecimento). */
type MenuSubItem = MenuLink | { label: string; itens: MenuLink[] };

/** Item do menu lateral: um link direto ou um grupo que abre as suas páginas. */
type MenuItem =
  { label: string; path: string; icon: LucideIcon } | { label: string; icon: LucideIcon; itens: MenuSubItem[] };

// Itens do menu lateral, na ordem em que aparecem. "Configurações" reúne os cadastros e regras que mudam
// o app: tipos de atividade e os subgrupos "Funcionalidades" (lista, senha do suporte), "Abastecimento" (postos,
// combustíveis, formas de pagamento) e "Manutenção" (tipos de manutenção, fornecedores).
const MENU_ITEMS: MenuItem[] = [
  { label: "Dashboard", path: ROUTES.dashboard, icon: LayoutDashboard },
  { label: "Motoristas", path: ROUTES.motoristas, icon: Users },
  { label: "Viagens", path: ROUTES.viagens, icon: Route },
  { label: "Notificações", path: ROUTES.notificacoes, icon: Bell },
  {
    label: "Configurações",
    icon: Settings,
    itens: [
      {
        label: "Funcionalidades",
        itens: [
          { label: "Lista", path: ROUTES.funcionalidades },
          { label: "Senha do suporte", path: ROUTES.senhaSuporte },
        ],
      },
      { label: "Tipos de atividade", path: ROUTES.tiposAtividades },
      {
        label: "Abastecimento",
        itens: [
          { label: "Postos", path: ROUTES.postos },
          { label: "Combustíveis", path: ROUTES.combustiveis },
          { label: "Formas pagamento", path: ROUTES.formasPagamento },
        ],
      },
      {
        label: "Manutenção",
        itens: [
          { label: "Tipos manutenção", path: ROUTES.tiposManutencao },
          { label: "Fornecedores", path: ROUTES.fornecedores },
        ],
      },
    ],
  },
];

/**
 * EXPORTS
 */
export type { MenuItem, MenuLink, MenuSubItem };
export { MENU_ITEMS, ROUTES };
