/**
 * IMPORTS
 */
import type { FC, FormEvent } from "react";
import type { TipoAtividadeFormViewModel } from "@/modules/tipos-atividades/presentation/view-model/use-tipo-atividade-form-view-model";
import { Button } from "@/shared/components/ui/button";
import { Card, CardHeader } from "@/shared/components/ui/card";
import { InputControlled } from "@/shared/components/ui/input/input-controlled";
import { PageHeader } from "@/shared/components/ui/page-header";
import { SelectControlled } from "@/shared/components/ui/select/select-controlled";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { SwitchControlled } from "@/shared/components/ui/switch/switch-controlled";

const TipoAtividadeFormView: FC<TipoAtividadeFormViewModel> = ({
  titulo,
  subtitulo,
  aviso,
  textoSalvar,
  control,
  categorias,
  identificador,
  isDirecaoVisivel,
  isCarregando,
  isSubmitting,
  onCancelar,
  onSubmit,
}) => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  if (isCarregando) {
    return (
      <section>
        <PageHeader title={titulo} subtitle={subtitulo} />
        <div className="p-8">
          <Skeleton className="h-64 w-full rounded-brand-lg" />
        </div>
      </section>
    );
  }

  return (
    <section>
      <PageHeader title={titulo} subtitle={subtitulo} />

      <form className="flex flex-col gap-6 p-8" onSubmit={handleSubmit} noValidate>
        <p className="text-sm text-muted">{aviso}</p>

        <Card>
          <CardHeader title="Atividade" description="Como ela aparece no app e onde entra na jornada." />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="flex flex-col gap-1">
              <InputControlled control={control} name="nome" label="Nome" placeholder="Ex.: Abastecimento" autoFocus />
              {identificador ? <span className="text-xs text-muted">Identificador: {identificador}</span> : null}
            </div>
            <SelectControlled control={control} name="categoria" label="Categoria" options={categorias} />
            <InputControlled
              control={control}
              name="descricao"
              label="Descrição (opcional)"
              placeholder="Ex.: Parada para abastecer o veículo"
            />
            <InputControlled
              control={control}
              name="ordem"
              label="Ordem no app (opcional)"
              placeholder="Sem ordem, vai para o fim"
              inputMode="numeric"
            />
            {isDirecaoVisivel ? (
              <div className="flex items-center justify-between gap-4 rounded-brand border border-border px-4 py-3 md:col-span-2">
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-text">Conta como direção</span>
                  <span className="text-xs text-muted">Entra no cálculo de direção contínua.</span>
                </div>
                <SwitchControlled control={control} name="contaComoDirecao" label="Conta como direção" />
              </div>
            ) : null}
          </div>
        </Card>

        <div className="flex justify-end gap-3">
          <Button type="button" appearance="ghost" onClick={onCancelar} disabled={isSubmitting}>
            Cancelar
          </Button>
          <Button type="submit" isLoading={isSubmitting}>
            {textoSalvar}
          </Button>
        </div>
      </form>
    </section>
  );
};

/**
 * EXPORTS
 */
export default TipoAtividadeFormView;
