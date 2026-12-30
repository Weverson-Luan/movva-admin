/**
 * IMPORTS
 */
import { Switch } from "@/shared/components/ui/switch";
import { Tabela } from "@/shared/components/ui/tabela";
import { ramoBadgeVariants } from "./fornecedores-lista.variants";
import type { FornecedoresListaProps } from "./interface";

// Um fornecedor por linha: abrir é editar.
const FornecedoresLista = ({
  itens,
  isLoading,
  textoVazio,
  onAbrirFornecedor,
  onAlternarFornecedor,
}: FornecedoresListaProps) => {
  return (
    <Tabela
      itens={itens}
      idDoItem={(item) => item.id}
      isLoading={isLoading}
      textoVazio={textoVazio}
      onAbrir={onAbrirFornecedor}
      nomeParaEditar={(fornecedor) => fornecedor.nome}
      colunas={[
        { titulo: "Nome", renderizar: (fornecedor) => fornecedor.nome },
        { titulo: "Ramo", renderizar: (fornecedor) => <span className={ramoBadgeVariants()}>{fornecedor.ramo}</span> },
        { titulo: "CNPJ", tom: "apoio", renderizar: (fornecedor) => fornecedor.cnpj },
        { titulo: "Cidade", tom: "apoio", renderizar: (fornecedor) => fornecedor.local },
        {
          titulo: "Ativo",
          isInterativa: true,
          renderizar: (fornecedor) => (
            <Switch
              checked={fornecedor.isAtivo}
              onCheckedChange={(ativo) => onAlternarFornecedor(fornecedor.id, ativo)}
              label={`${fornecedor.isAtivo ? "Desativar" : "Ativar"} ${fornecedor.nome}`}
              disabled={fornecedor.isAlterando}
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
export { FornecedoresLista };
