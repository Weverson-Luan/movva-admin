/**
 * IMPORTS
 */
import type { FC, FormEvent } from "react";
import type { NovoCombustivelViewModel } from "@/modules/combustiveis/presentation/view-model/use-novo-combustivel-view-model";
import { Button } from "@/shared/components/ui/button";
import { Card, CardHeader } from "@/shared/components/ui/card";
import { InputControlled } from "@/shared/components/ui/input/input-controlled";
import { PageHeader } from "@/shared/components/ui/page-header";

const NovoCombustivelView: FC<NovoCombustivelViewModel> = ({
  titulo,
  subtitulo,
  control,
  identificador,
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
        <Card>
          <CardHeader title="Combustível" description="Como ele aparece no abastecimento do app." />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="flex flex-col gap-1">
              <InputControlled control={control} name="nome" label="Nome" placeholder="Ex.: Diesel S10" autoFocus />
              {identificador ? <span className="text-xs text-muted">Identificador: {identificador}</span> : null}
            </div>
            <InputControlled control={control} name="unidade" label="Unidade" placeholder="Ex.: L" />
            <div className="md:col-span-2">
              <InputControlled
                control={control}
                name="descricao"
                label="Descrição (opcional)"
                placeholder="Ex.: Diesel com 10 ppm de enxofre"
              />
            </div>
          </div>
        </Card>

        <div className="flex justify-end gap-3">
          <Button type="button" appearance="ghost" onClick={onCancelar} disabled={isSubmitting}>
            Cancelar
          </Button>
          <Button type="submit" isLoading={isSubmitting}>
            Criar combustível
          </Button>
        </div>
      </form>
    </section>
  );
};

/**
 * EXPORTS
 */
export default NovoCombustivelView;
