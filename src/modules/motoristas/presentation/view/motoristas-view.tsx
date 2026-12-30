/**
 * IMPORTS
 */
import { Plus } from "lucide-react";
import type { FC } from "react";
import { MotoristasTable } from "@/modules/motoristas/components/motoristas-table";
import type { MotoristasViewModel } from "@/modules/motoristas/presentation/view-model/use-motoristas-view-model";
import { Button } from "@/shared/components/ui/button";
import { PageHeader } from "@/shared/components/ui/page-header";
import { Pagination } from "@/shared/components/ui/pagination";

const MotoristasView: FC<MotoristasViewModel> = ({
  titulo,
  subtitulo,
  isLoading,
  itens,
  paginacao,
  onNovoMotorista,
  onAbrirMotorista,
}) => {
  return (
    <section>
      <PageHeader title={titulo} subtitle={subtitulo} />

      <div className="flex flex-col gap-5 p-8">
        <div className="flex justify-end">
          <Button onClick={onNovoMotorista}>
            <Plus size={18} aria-hidden />
            Novo motorista
          </Button>
        </div>

        <MotoristasTable itens={itens} isLoading={isLoading} onAbrirMotorista={onAbrirMotorista} />

        {paginacao.total > 0 ? <Pagination {...paginacao} /> : null}
      </div>
    </section>
  );
};

/**
 * EXPORTS
 */
export default MotoristasView;
