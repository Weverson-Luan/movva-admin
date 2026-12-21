/**
 * IMPORTS
 */
import type { FC, FormEvent } from "react";
import type { NovaFormaPagamentoViewModel } from "@/modules/formas-pagamento/presentation/view-model/use-nova-forma-pagamento-view-model";
import { Button } from "@/shared/components/ui/button";
import { Card, CardHeader } from "@/shared/components/ui/card";
import { InputControlled } from "@/shared/components/ui/input/input-controlled";
import { PageHeader } from "@/shared/components/ui/page-header";
import { SelectControlled } from "@/shared/components/ui/select/select-controlled";

const NovaFormaPagamentoView: FC<NovaFormaPagamentoViewModel> = ({
  titulo,
  subtitulo,
  aviso,
  control,
  isEscolhendoEmpresa,
  empresas,
  isCarregandoEmpresas,
  isSubmitting,
  onCancelar,
  onSubmit,
}) => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <section>
      <PageHeader title={titulo} subtitle={subtitulo} />

      <form className="flex flex-col gap-6 p-8" onSubmit={handleSubmit} noValidate>
        <p className="text-sm text-muted">{aviso}</p>

        <Card>
          <CardHeader title="Forma de pagamento" description="Como ela aparece para o motorista no abastecimento." />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <InputControlled control={control} name="nome" label="Nome" placeholder="Ex.: Vale combustível" autoFocus />
            {isEscolhendoEmpresa ? (
              <SelectControlled
                control={control}
                name="empresaId"
                label="Empresa"
                placeholder={isCarregandoEmpresas ? "Carregando empresas…" : "Selecione a empresa"}
                options={empresas}
                disabled={isCarregandoEmpresas}
              />
            ) : null}
          </div>
        </Card>

        <div className="flex justify-end gap-3">
          <Button type="button" appearance="ghost" onClick={onCancelar} disabled={isSubmitting}>
            Cancelar
          </Button>
          <Button type="submit" isLoading={isSubmitting}>
            Criar forma de pagamento
          </Button>
        </div>
      </form>
    </section>
  );
};

/**
 * EXPORTS
 */
export default NovaFormaPagamentoView;
