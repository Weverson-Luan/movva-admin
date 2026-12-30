/**
 * IMPORTS
 */
import { Switch } from "@/shared/components/ui/switch";
import { Tabela } from "@/shared/components/ui/tabela";
import type { SeletorDeDestinatariosProps } from "./interface";

// Um motorista por linha: o interruptor diz se ele recebe a notificação.
const SeletorDeDestinatarios = ({
  motoristas,
  isLoading,
  textoVazio,
  onAlternarMotorista,
}: SeletorDeDestinatariosProps) => {
  return (
    <Tabela
      itens={motoristas}
      idDoItem={(motorista) => motorista.motoristaId}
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
              onCheckedChange={(isEscolhido) => onAlternarMotorista(motorista.motoristaId, isEscolhido)}
              label={`Enviar para ${motorista.nome}`}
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
export { SeletorDeDestinatarios };
