/**
 * IMPORTS
 */
import { Search } from "lucide-react";
import type { FC } from "react";
import { MotoristasDaFeatureFlagLista } from "@/modules/feature-flags/components/motoristas-da-feature-flag-lista";
import type { MotoristasDaFeatureFlagViewModel } from "@/modules/feature-flags/presentation/view-model/use-motoristas-da-feature-flag-view-model";
import { Input } from "@/shared/components/ui/input";
import { PageHeader } from "@/shared/components/ui/page-header";
import { Pagination } from "@/shared/components/ui/pagination";

const MotoristasDaFeatureFlagView: FC<MotoristasDaFeatureFlagViewModel> = ({
  titulo,
  subtitulo,
  ajuda,
  isSemEmpresa,
  isLoading,
  busca,
  onBuscar,
  escolhas,
  itens,
  textoVazio,
  paginacao,
  onEscolher,
}) => {
  return (
    <section>
      <PageHeader title={titulo} subtitle={subtitulo} />

      <div className="flex flex-col gap-5 p-8">
        <p className="text-sm text-muted">{ajuda}</p>

        {isSemEmpresa ? (
          <div className="rounded-brand-lg border border-dashed border-border px-5 py-12 text-center text-sm text-muted">
            Volte a Funcionalidades e escolha a empresa para ver os motoristas.
          </div>
        ) : (
          <>
            <Input
              label="Buscar motorista"
              type="search"
              placeholder="Nome ou matrícula"
              icon={<Search size={18} aria-hidden />}
              value={busca}
              onChange={(event) => onBuscar(event.target.value)}
            />
            <MotoristasDaFeatureFlagLista
              itens={itens}
              escolhas={escolhas}
              isLoading={isLoading}
              textoVazio={textoVazio}
              onEscolher={onEscolher}
            />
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
export default MotoristasDaFeatureFlagView;
