/**
 * IMPORTS
 */
import { SituacaoBadge } from "@/modules/motoristas/components/situacao-badge";
import { Tabela } from "@/shared/components/ui/tabela";
import type { MotoristasTableProps } from "./interface";

// Um motorista por linha: abrir leva ao detalhe.
const MotoristasTable = ({ itens, isLoading, onAbrirMotorista }: MotoristasTableProps) => {
  return (
    <Tabela
      itens={itens}
      idDoItem={(item) => item.id}
      isLoading={isLoading}
      textoVazio="Nenhum motorista cadastrado ainda."
      onAbrir={onAbrirMotorista}
      colunas={[
        { titulo: "Nome", renderizar: (motorista) => motorista.nome },
        { titulo: "Matrícula", tom: "apoio", renderizar: (motorista) => motorista.matricula },
        { titulo: "CNH", tom: "apoio", renderizar: (motorista) => motorista.cnh },
        { titulo: "Admissão", tom: "apoio", renderizar: (motorista) => motorista.admissao },
        { titulo: "Situação", renderizar: (motorista) => <SituacaoBadge situacao={motorista.situacao} /> },
      ]}
    />
  );
};

/**
 * EXPORTS
 */
export { MotoristasTable };
