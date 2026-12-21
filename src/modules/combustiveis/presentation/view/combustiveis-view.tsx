/**
 * IMPORTS
 */
import { Plus } from "lucide-react";
import type { FC } from "react";
import { CombustiveisLista } from "@/modules/combustiveis/components/combustiveis-lista";
import type { CombustiveisViewModel } from "@/modules/combustiveis/presentation/view-model/use-combustiveis-view-model";
import { Button } from "@/shared/components/ui/button";
import { PageHeader } from "@/shared/components/ui/page-header";

const CombustiveisView: FC<CombustiveisViewModel> = ({
  titulo,
  subtitulo,
  ajuda,
  isLoading,
  itens,
  onAlternarCombustivel,
  onNovoCombustivel,
}) => {
  return (
    <section>
      <PageHeader title={titulo} subtitle={subtitulo} />

      <div className="flex flex-col gap-5 p-8">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm text-muted">{ajuda}</p>
          <Button onClick={onNovoCombustivel} className="shrink-0">
            <Plus size={18} aria-hidden />
            Novo combustível
          </Button>
        </div>

        <CombustiveisLista itens={itens} isLoading={isLoading} onAlternarCombustivel={onAlternarCombustivel} />
      </div>
    </section>
  );
};

/**
 * EXPORTS
 */
export default CombustiveisView;
