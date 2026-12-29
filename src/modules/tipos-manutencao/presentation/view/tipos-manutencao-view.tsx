/**
 * IMPORTS
 */
import { Plus } from "lucide-react";
import type { FC } from "react";
import { TiposManutencaoLista } from "@/modules/tipos-manutencao/components/tipos-manutencao-lista";
import type { TiposManutencaoViewModel } from "@/modules/tipos-manutencao/presentation/view-model/use-tipos-manutencao-view-model";
import { Button } from "@/shared/components/ui/button";
import { PageHeader } from "@/shared/components/ui/page-header";
import { Pagination } from "@/shared/components/ui/pagination";
import { Select } from "@/shared/components/ui/select";

const TiposManutencaoView: FC<TiposManutencaoViewModel> = ({
  titulo,
  subtitulo,
  ajuda,
  isEscolhendoEmpresa,
  empresas,
  isCarregandoEmpresas,
  empresaSelecionada,
  onSelecionarEmpresa,
  isAguardandoEmpresa,
  isLoading,
  itens,
  paginacao,
  onAlternarTipo,
  onNovoTipo,
}) => {
  return (
    <section>
      <PageHeader
        title={titulo}
        subtitle={subtitulo}
        aside={
          isEscolhendoEmpresa ? (
            <Select
              label="Empresa"
              hideLabel
              size="sm"
              placeholder={isCarregandoEmpresas ? "Carregando empresas…" : "Selecione a empresa"}
              options={empresas}
              value={empresaSelecionada}
              onChange={(event) => onSelecionarEmpresa(event.target.value)}
              disabled={isCarregandoEmpresas}
            />
          ) : null
        }
      />

      <div className="flex flex-col gap-5 p-8">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm text-muted">{ajuda}</p>
          <Button onClick={onNovoTipo} className="shrink-0">
            <Plus size={18} aria-hidden />
            Novo tipo
          </Button>
        </div>

        {isAguardandoEmpresa ? (
          <div className="rounded-brand-lg border border-dashed border-border px-5 py-12 text-center text-sm text-muted">
            Escolha a empresa para ver e gerenciar os tipos de manutenção.
          </div>
        ) : (
          <>
            <TiposManutencaoLista itens={itens} isLoading={isLoading} onAlternarTipo={onAlternarTipo} />
            {paginacao.total > 0 ? <Pagination {...paginacao} /> : null}
          </>
        )}
      </div>
    </section>
  );
};

/**
 * EXPORTS
 */
export default TiposManutencaoView;
