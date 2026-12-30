/**
 * IMPORTS
 */
import type { EscolhaDoMotorista } from "@/modules/feature-flags/presentation/view-model/use-motoristas-da-feature-flag-view-model";
import { Select } from "@/shared/components/ui/select";
import { Tabela } from "@/shared/components/ui/tabela";
import type { MotoristasDaFeatureFlagListaProps } from "./interface";

// Um motorista por linha: seguir a empresa ou ter valor próprio.
const MotoristasDaFeatureFlagLista = ({
  itens,
  escolhas,
  isLoading,
  textoVazio,
  onEscolher,
}: MotoristasDaFeatureFlagListaProps) => {
  return (
    <Tabela
      itens={itens}
      idDoItem={(motorista) => motorista.usuarioId}
      isLoading={isLoading}
      textoVazio={textoVazio}
      colunas={[
        { titulo: "Motorista", renderizar: (motorista) => motorista.nome },
        { titulo: "Matrícula", tom: "apoio", renderizar: (motorista) => motorista.matricula },
        { titulo: "No app", tom: "apoio", renderizar: (motorista) => motorista.situacaoLabel },
        {
          titulo: "Escolha",
          isInterativa: true,
          renderizar: (motorista) => (
            <Select
              label={`Funcionalidade para ${motorista.nome}`}
              hideLabel
              size="sm"
              options={escolhas}
              value={motorista.escolha}
              onChange={(event) => onEscolher(motorista.usuarioId, event.target.value as EscolhaDoMotorista)}
              disabled={motorista.isAlterando}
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
export { MotoristasDaFeatureFlagLista };
