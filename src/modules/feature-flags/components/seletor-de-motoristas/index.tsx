/**
 * IMPORTS
 */
import { Switch } from "@/shared/components/ui/switch";
import { Tabela } from "@/shared/components/ui/tabela";
import type { SeletorDeMotoristasProps } from "./interface";

// Um motorista por linha: o interruptor diz se ele recebe a funcionalidade.
const SeletorDeMotoristas = ({ motoristas, isLoading, textoVazio, onAlternarMotorista }: SeletorDeMotoristasProps) => {
  return (
    <Tabela
      itens={motoristas}
      idDoItem={(motorista) => motorista.usuarioId}
      isLoading={isLoading}
      textoVazio={textoVazio}
      colunas={[
        { titulo: "Motorista", renderizar: (motorista) => motorista.nome },
        { titulo: "Matrícula", tom: "apoio", renderizar: (motorista) => motorista.matricula },
        {
          titulo: "Recebe",
          isInterativa: true,
          renderizar: (motorista) => (
            <Switch
              checked={motorista.isEscolhido}
              onCheckedChange={(isEscolhido) => onAlternarMotorista(motorista.usuarioId, isEscolhido)}
              label={`Funcionalidade para ${motorista.nome}`}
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
export { SeletorDeMotoristas };
