/**
 * IMPORTS
 */
import { Switch } from "@/shared/components/ui/switch";
import { Tabela } from "@/shared/components/ui/tabela";
import { SEM_VALOR } from "@/shared/utils/datas";
import type { CombustiveisListaProps } from "./interface";

// Um combustível por linha.
const CombustiveisLista = ({ itens, isLoading, onAlternarCombustivel }: CombustiveisListaProps) => {
  return (
    <Tabela
      itens={itens}
      idDoItem={(item) => item.id}
      isLoading={isLoading}
      textoVazio="Nenhum combustível cadastrado."
      colunas={[
        { titulo: "Nome", renderizar: (combustivel) => combustivel.nome },
        { titulo: "Unidade", tom: "apoio", renderizar: (combustivel) => combustivel.unidadeLabel },
        { titulo: "Descrição", tom: "apoio", renderizar: (combustivel) => combustivel.descricao ?? SEM_VALOR },
        {
          titulo: "Ativo",
          isInterativa: true,
          renderizar: (combustivel) => (
            <Switch
              checked={combustivel.isAtivo}
              onCheckedChange={(ativo) => onAlternarCombustivel(combustivel.id, ativo)}
              label={`${combustivel.isAtivo ? "Desativar" : "Ativar"} ${combustivel.nome}`}
              disabled={combustivel.isAlterando}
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
export { CombustiveisLista };
