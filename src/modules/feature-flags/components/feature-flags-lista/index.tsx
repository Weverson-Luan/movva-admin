/**
 * IMPORTS
 */
import { Button } from "@/shared/components/ui/button";
import { Switch } from "@/shared/components/ui/switch";
import { Tabela } from "@/shared/components/ui/tabela";
import { SEM_VALOR } from "@/shared/utils/datas";
import { featureFlagsListaVariants } from "./feature-flags-lista.variants";
import type { FeatureFlagsListaProps } from "./interface";

// Uma funcionalidade por linha: o interruptor vale para a empresa; "Motoristas" abre um a um.
// Abrir é editar, só nas criadas pela empresa.
const FeatureFlagsLista = ({
  itens,
  isLoading,
  onAlternarFeatureFlag,
  onAbrirMotoristas,
  onEditar,
}: FeatureFlagsListaProps) => {
  const styles = featureFlagsListaVariants();

  return (
    <Tabela
      itens={itens}
      idDoItem={(item) => item.id}
      isLoading={isLoading}
      textoVazio="Nenhuma funcionalidade cadastrada."
      onAbrir={onEditar}
      podeAbrir={(item) => item.isDaEmpresa}
      nomeParaEditar={(item) => item.nome}
      colunas={[
        {
          titulo: "Funcionalidade",
          renderizar: (item) => (
            <>
              <span className={styles.nameLine()}>
                {item.nome}
                {item.isDaEmpresa ? <span className={styles.badge()}>Da empresa</span> : null}
              </span>
              {item.chave ? <span className={styles.key()}>{item.chave}</span> : null}
            </>
          ),
        },
        { titulo: "Descrição", tom: "apoio", renderizar: (item) => item.descricao ?? SEM_VALOR },
        {
          titulo: "Ativo",
          isInterativa: true,
          renderizar: (item) => (
            <Switch
              checked={item.isAtivaNaEmpresa}
              onCheckedChange={(ativo) => onAlternarFeatureFlag(item.id, ativo)}
              label={`${item.isAtivaNaEmpresa ? "Desligar" : "Ligar"} ${item.nome}`}
              disabled={item.isAlterando}
            />
          ),
        },
        {
          titulo: "Por motorista",
          isInterativa: true,
          renderizar: (item) => (
            <Button
              appearance="ghost"
              size="sm"
              onClick={() => onAbrirMotoristas(item.id)}
              aria-label={`Motoristas de ${item.nome}`}
            >
              Motoristas
            </Button>
          ),
        },
      ]}
    />
  );
};

/**
 * EXPORTS
 */
export { FeatureFlagsLista };
