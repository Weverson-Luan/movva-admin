/**
 * IMPORTS
 */
import { Switch } from "@/shared/components/ui/switch";
import { Tabela } from "@/shared/components/ui/tabela";
import { formasPagamentoListaVariants } from "./formas-pagamento-lista.variants";
import type { FormasPagamentoListaProps } from "./interface";

// Uma forma de pagamento por linha; o interruptor vale só para a empresa.
const FormasPagamentoLista = ({ itens, isLoading, onAlternarForma }: FormasPagamentoListaProps) => {
  const styles = formasPagamentoListaVariants();

  return (
    <Tabela
      itens={itens}
      idDoItem={(item) => item.forma}
      isLoading={isLoading}
      textoVazio="Nenhuma forma de pagamento encontrada."
      colunas={[
        {
          titulo: "Nome",
          renderizar: (item) => (
            <span className={styles.nameLine()}>
              {item.nome}
              {item.isDaEmpresa ? <span className={styles.badge()}>Da empresa</span> : null}
            </span>
          ),
        },
        {
          titulo: "Ativo",
          isInterativa: true,
          renderizar: (item) => (
            <Switch
              checked={item.isAtiva}
              onCheckedChange={(ativo) => onAlternarForma(item.forma, ativo)}
              label={`${item.isAtiva ? "Desligar" : "Ligar"} ${item.nome}`}
              disabled={item.isAlterando}
            />
          ),
        },
      ]}
    />
  );
};

/**
 * EXPORTS
 */
export { FormasPagamentoLista };
