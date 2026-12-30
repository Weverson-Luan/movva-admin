/**
 * IMPORTS
 */
import { Switch } from "@/shared/components/ui/switch";
import { Tabela } from "@/shared/components/ui/tabela";
import { SEM_VALOR } from "@/shared/utils/datas";
import { CATEGORIA_LABEL } from "./constants";
import type { TiposAtividadesListaProps } from "./interface";
import { categoriaBadgeVariants } from "./tipos-atividades-lista.variants";

// Um tipo por linha: abrir é editar; o interruptor vale só para a empresa.
const TiposAtividadesLista = ({ itens, isLoading, onAbrirTipo, onAlternarTipo }: TiposAtividadesListaProps) => {
  return (
    <Tabela
      itens={itens}
      idDoItem={(item) => item.id}
      isLoading={isLoading}
      textoVazio="Nenhum tipo de atividade cadastrado."
      onAbrir={onAbrirTipo}
      nomeParaEditar={(tipo) => tipo.nome}
      colunas={[
        { titulo: "Nome", renderizar: (tipo) => tipo.nome },
        { titulo: "Slug", tom: "apoio", renderizar: (tipo) => tipo.slug },
        {
          titulo: "Categoria",
          renderizar: (tipo) => (
            <span className={categoriaBadgeVariants({ categoria: tipo.categoria })}>
              {CATEGORIA_LABEL[tipo.categoria]}
            </span>
          ),
        },
        { titulo: "Descrição", tom: "apoio", renderizar: (tipo) => tipo.descricao ?? SEM_VALOR },
        {
          titulo: "Ativo",
          isInterativa: true,
          renderizar: (tipo) => (
            // Travado: a dica explica por que a empresa não consegue ligar.
            <span title={tipo.isDesativadoNoSistema ? "Desativado no sistema" : undefined}>
              <Switch
                checked={tipo.isAtivoNaEmpresa}
                onCheckedChange={(ativo) => onAlternarTipo(tipo.id, ativo)}
                label={`${tipo.isAtivoNaEmpresa ? "Desligar" : "Ligar"} ${tipo.nome}`}
                disabled={tipo.isDesativadoNoSistema || tipo.isAlterando}
              />
            </span>
          ),
        },
      ]}
    />
  );
};

/**
 * EXPORTS
 */
export { TiposAtividadesLista };
