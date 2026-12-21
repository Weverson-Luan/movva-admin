/**
 * IMPORTS
 */
import { ChevronLeft, ChevronRight, Plus, Search } from "lucide-react";
import type { FC } from "react";
import { FornecedoresLista } from "@/modules/fornecedores/components/fornecedores-lista";
import type { FiltroSituacao } from "@/modules/fornecedores/presentation/view-model/opcoes-fornecedor";
import type { FornecedoresViewModel } from "@/modules/fornecedores/presentation/view-model/use-fornecedores-view-model";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { PageHeader } from "@/shared/components/ui/page-header";
import { Select } from "@/shared/components/ui/select";

const FornecedoresView: FC<FornecedoresViewModel> = ({
  titulo,
  subtitulo,
  ajuda,
  isEscolhendoEmpresa,
  empresas,
  isCarregandoEmpresas,
  empresaSelecionada,
  onSelecionarEmpresa,
  isAguardandoEmpresa,
  busca,
  onBuscar,
  situacoes,
  situacao,
  onFiltrarSituacao,
  isLoading,
  itens,
  textoVazio,
  resumoPaginacao,
  podeVoltar,
  podeAvancar,
  onPaginaAnterior,
  onProximaPagina,
  onNovoFornecedor,
  onAbrirFornecedor,
  onAlternarFornecedor,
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
          <Button onClick={onNovoFornecedor} className="shrink-0">
            <Plus size={18} aria-hidden />
            Novo fornecedor
          </Button>
        </div>

        {isAguardandoEmpresa ? (
          <div className="rounded-brand-lg border border-dashed border-border px-5 py-12 text-center text-sm text-muted">
            Escolha a empresa para ver e gerenciar os fornecedores.
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-[1fr_12rem]">
              <Input
                label="Buscar"
                placeholder="Nome ou CNPJ"
                icon={<Search size={16} aria-hidden />}
                value={busca}
                onChange={(event) => onBuscar(event.target.value)}
              />
              <Select
                label="Situação"
                options={situacoes}
                value={situacao}
                onChange={(event) => onFiltrarSituacao(event.target.value as FiltroSituacao)}
              />
            </div>

            <p className="text-sm text-muted">{isLoading ? "Carregando…" : resumoPaginacao}</p>

            <FornecedoresLista
              itens={itens}
              isLoading={isLoading}
              textoVazio={textoVazio}
              onAbrirFornecedor={onAbrirFornecedor}
              onAlternarFornecedor={onAlternarFornecedor}
            />

            <div className="flex justify-end gap-2">
              <Button appearance="ghost" onClick={onPaginaAnterior} disabled={!podeVoltar} aria-label="Página anterior">
                <ChevronLeft size={18} aria-hidden />
              </Button>
              <Button appearance="ghost" onClick={onProximaPagina} disabled={!podeAvancar} aria-label="Próxima página">
                <ChevronRight size={18} aria-hidden />
              </Button>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

/**
 * EXPORTS
 */
export default FornecedoresView;
