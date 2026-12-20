/**
 * IMPORTS
 */
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import type { FC } from "react";
import { MotoristasTable } from "@/modules/motoristas/components/motoristas-table";
import type { MotoristasViewModel } from "@/modules/motoristas/presentation/view-model/use-motoristas-view-model";
import { Button } from "@/shared/components/ui/button";
import { PageHeader } from "@/shared/components/ui/page-header";

const MotoristasView: FC<MotoristasViewModel> = ({
  titulo,
  subtitulo,
  isLoading,
  itens,
  resumoPaginacao,
  podeVoltar,
  podeAvancar,
  onPaginaAnterior,
  onProximaPagina,
  onNovoMotorista,
  onAbrirMotorista,
}) => {
  return (
    <section>
      <PageHeader title={titulo} subtitle={subtitulo} />

      <div className="flex flex-col gap-5 p-8">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm text-muted">{isLoading ? "Carregando…" : resumoPaginacao}</p>
          <Button onClick={onNovoMotorista}>
            <Plus size={18} aria-hidden />
            Novo motorista
          </Button>
        </div>

        <MotoristasTable itens={itens} isLoading={isLoading} onAbrirMotorista={onAbrirMotorista} />

        <div className="flex justify-end gap-2">
          <Button appearance="ghost" onClick={onPaginaAnterior} disabled={!podeVoltar} aria-label="Página anterior">
            <ChevronLeft size={18} aria-hidden />
          </Button>
          <Button appearance="ghost" onClick={onProximaPagina} disabled={!podeAvancar} aria-label="Próxima página">
            <ChevronRight size={18} aria-hidden />
          </Button>
        </div>
      </div>
    </section>
  );
};

/**
 * EXPORTS
 */
export default MotoristasView;
