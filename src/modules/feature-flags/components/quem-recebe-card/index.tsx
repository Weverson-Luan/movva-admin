/**
 * IMPORTS
 */
import { Search } from "lucide-react";
import { SeletorDeMotoristas } from "@/modules/feature-flags/components/seletor-de-motoristas";
import { Card, CardHeader } from "@/shared/components/ui/card";
import { Input } from "@/shared/components/ui/input";
import { Pagination } from "@/shared/components/ui/pagination";
import type { QuemRecebeCardProps } from "./interface";

// Motoristas que recebem a funcionalidade, com busca: na criação e na edição.
const QuemRecebeCard = ({ resumo, busca, onBuscar, paginacao, ...seletor }: QuemRecebeCardProps) => {
  return (
    <Card>
      <CardHeader title="Quem recebe" description={resumo} />
      <div className="flex flex-col gap-5">
        <Input
          label="Buscar motorista"
          type="search"
          placeholder="Nome ou matrícula"
          icon={<Search size={18} aria-hidden />}
          value={busca}
          onChange={(event) => onBuscar(event.target.value)}
          onKeyDown={(event) => {
            // Enter na busca não envia o formulário.
            if (event.key === "Enter") event.preventDefault();
          }}
        />
        <SeletorDeMotoristas {...seletor} />
        {paginacao.total > 0 ? <Pagination {...paginacao} /> : null}
      </div>
    </Card>
  );
};

/**
 * EXPORTS
 */
export { QuemRecebeCard };
