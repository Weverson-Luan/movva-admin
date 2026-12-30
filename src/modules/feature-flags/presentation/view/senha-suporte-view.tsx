/**
 * IMPORTS
 */
import type { FC } from "react";
import { SenhaSuporteCard } from "@/modules/feature-flags/components/senha-suporte-card";
import type { SenhaSuporteViewModel } from "@/modules/feature-flags/presentation/view-model/use-senha-suporte-view-model";
import { PageHeader } from "@/shared/components/ui/page-header";
import { Select } from "@/shared/components/ui/select";

const SenhaSuporteView: FC<SenhaSuporteViewModel> = ({
  titulo,
  subtitulo,
  ajuda,
  isEscolhendoEmpresa,
  empresas,
  isCarregandoEmpresas,
  empresaSelecionada,
  onSelecionarEmpresa,
  isAguardandoEmpresa,
  ...card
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
        <p className="text-sm text-muted">{ajuda}</p>
        {isAguardandoEmpresa ? (
          <div className="rounded-brand-lg border border-dashed border-border px-5 py-12 text-center text-sm text-muted">
            Escolha a empresa para definir a senha do suporte.
          </div>
        ) : (
          <SenhaSuporteCard {...card} />
        )}
      </div>
    </section>
  );
};

/**
 * EXPORTS
 */
export default SenhaSuporteView;
