/**
 * IMPORTS
 */

type TabItem<T extends string> = {
  value: T;
  label: string;
};

type TabsProps<T extends string> = {
  /** Nome da navegação para leitor de tela (ex.: "Seções do motorista"). */
  label: string;
  tabs: TabItem<T>[];
  value: T;
  onChange: (value: T) => void;
};

/**
 * EXPORTS
 */
export type { TabItem, TabsProps };
