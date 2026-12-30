/**
 * IMPORTS
 */
import { AndamentoBadge } from "@/modules/viagens/components/andamento-badge";
import { Tabela } from "@/shared/components/ui/tabela";
import type { ViagensListaProps } from "./interface";

// Uma viagem por linha: abrir mostra o detalhe.
const ViagensLista = ({ itens, isLoading, textoVazio, onAbrirViagem }: ViagensListaProps) => {
  return (
    <Tabela
      itens={itens}
      idDoItem={(viagem) => viagem.id}
      isLoading={isLoading}
      textoVazio={textoVazio}
      onAbrir={onAbrirViagem}
      colunas={[
        { titulo: "Motorista", renderizar: (viagem) => viagem.motorista },
        { titulo: "Veículo", renderizar: (viagem) => viagem.placa },
        { titulo: "Manifesto", tom: "apoio", renderizar: (viagem) => viagem.manifesto },
        { titulo: "Trajeto", tom: "apoio", renderizar: (viagem) => viagem.trajeto },
        { titulo: "Início", tom: "apoio", renderizar: (viagem) => viagem.inicio },
        { titulo: "Andamento", renderizar: (viagem) => <AndamentoBadge andamento={viagem.andamento} /> },
      ]}
    />
  );
};

/**
 * EXPORTS
 */
export { ViagensLista };
