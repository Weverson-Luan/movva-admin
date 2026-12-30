/**
 * IMPORTS
 */
import { Plus } from "lucide-react";
import type { FC } from "react";
import { FormasPagamentoLista } from "@/modules/formas-pagamento/components/formas-pagamento-lista";
import type { FormasPagamentoViewModel } from "@/modules/formas-pagamento/presentation/view-model/use-formas-pagamento-view-model";
import { Button } from "@/shared/components/ui/button";
import { PageHeader } from "@/shared/components/ui/page-header";
import { Pagination } from "@/shared/components/ui/pagination";
import { Select } from "@/shared/components/ui/select";

const FormasPagamentoView: FC<FormasPagamentoViewModel> = ({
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
  onAlternarForma,
  onNovaForma,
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
          <Button onClick={onNovaForma} className="shrink-0">
            <Plus size={18} aria-hidden />
            Nova forma
          </Button>
        </div>

        {isAguardandoEmpresa ? (
          <div className="rounded-brand-lg border border-dashed border-border px-5 py-12 text-center text-sm text-muted">
            Escolha a empresa para ver e gerenciar as formas de pagamento.
          </div>
        ) : (
          <>
            <FormasPagamentoLista itens={itens} isLoading={isLoading} onAlternarForma={onAlternarForma} />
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
export default FormasPagamentoView;
