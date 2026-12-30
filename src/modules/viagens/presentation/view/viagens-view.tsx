/**
 * IMPORTS
 */
import { Plus } from "lucide-react";
import type { FC } from "react";
import { ViagensLista } from "@/modules/viagens/components/viagens-lista";
import type { FiltroAndamento } from "@/modules/viagens/presentation/view-model/opcoes-viagem";
import type { ViagensViewModel } from "@/modules/viagens/presentation/view-model/use-viagens-view-model";
import { Button } from "@/shared/components/ui/button";
import { PageHeader } from "@/shared/components/ui/page-header";
import { Pagination } from "@/shared/components/ui/pagination";
import { Select } from "@/shared/components/ui/select";

const ViagensView: FC<ViagensViewModel> = ({
  titulo,
  subtitulo,
  isEscolhendoEmpresa,
  empresas,
  isCarregandoEmpresas,
  empresaSelecionada,
  onSelecionarEmpresa,
  isAguardandoEmpresa,
  filtros,
  filtro,
  onFiltrar,
  isLoading,
  itens,
  textoVazio,
  paginacao,
  onNovaViagem,
  onAbrirViagem,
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
        <div className="flex items-end justify-between gap-4">
          <Select
            label="Andamento"
            options={filtros}
            value={filtro}
            onChange={(event) => onFiltrar(event.target.value as FiltroAndamento)}
            disabled={isAguardandoEmpresa}
          />
          <Button onClick={onNovaViagem} className="shrink-0">
            <Plus size={18} aria-hidden />
            Nova viagem
          </Button>
        </div>

        {isAguardandoEmpresa ? (
          <div className="rounded-brand-lg border border-dashed border-border px-5 py-12 text-center text-sm text-muted">
            Escolha a empresa para ver as viagens.
          </div>
        ) : (
          <>
            <ViagensLista itens={itens} isLoading={isLoading} textoVazio={textoVazio} onAbrirViagem={onAbrirViagem} />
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
export default ViagensView;
