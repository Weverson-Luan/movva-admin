/**
 * IMPORTS
 */
import { Switch } from "@/shared/components/ui/switch";
import { Tabela } from "@/shared/components/ui/tabela";
import type { PostosListaProps } from "./interface";
import { postosListaVariants } from "./postos-lista.variants";

// Um posto por linha: abrir é editar.
const PostosLista = ({ itens, isLoading, onAbrirPosto, onAlternarPosto }: PostosListaProps) => {
  const styles = postosListaVariants();

  return (
    <Tabela
      itens={itens}
      idDoItem={(item) => item.id}
      isLoading={isLoading}
      textoVazio="Nenhum posto cadastrado."
      onAbrir={onAbrirPosto}
      nomeParaEditar={(posto) => posto.nome}
      colunas={[
        {
          titulo: "Nome",
          renderizar: (posto) => (
            <span className={styles.nameLine()}>
              {posto.nome}
              {posto.isConveniado ? <span className={styles.badge()}>Conveniado</span> : null}
            </span>
          ),
        },
        { titulo: "Bandeira", tom: "apoio", renderizar: (posto) => posto.bandeira },
        { titulo: "Cidade", tom: "apoio", renderizar: (posto) => posto.local },
        {
          titulo: "Ativo",
          isInterativa: true,
          renderizar: (posto) => (
            <Switch
              checked={posto.isAtivo}
              onCheckedChange={(ativo) => onAlternarPosto(posto.id, ativo)}
              label={`${posto.isAtivo ? "Desativar" : "Ativar"} ${posto.nome}`}
              disabled={posto.isAlterando}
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
export { PostosLista };
