/**
 * IMPORTS
 */
import type { FC, FormEvent } from "react";
import { QuemRecebeCard } from "@/modules/feature-flags/components/quem-recebe-card";
import type { EditarFeatureFlagViewModel } from "@/modules/feature-flags/presentation/view-model/use-editar-feature-flag-view-model";
import { Button } from "@/shared/components/ui/button";
import { Card, CardHeader } from "@/shared/components/ui/card";
import { Input } from "@/shared/components/ui/input";
import { InputControlled } from "@/shared/components/ui/input/input-controlled";
import { PageHeader } from "@/shared/components/ui/page-header";

const EditarFeatureFlagView: FC<EditarFeatureFlagViewModel> = ({
  titulo,
  subtitulo,
  chave,
  control,
  isCarregando,
  isNaoEncontrada,
  quemRecebe,
  isSubmitting,
  onVoltar,
  onSubmit,
}) => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <section>
      <PageHeader title={titulo} subtitle={subtitulo} />

      {isNaoEncontrada ? (
        <div className="flex flex-col items-center gap-5 p-8">
          <p className="text-sm text-muted">Só dá para editar funcionalidades criadas pela empresa.</p>
          <Button appearance="ghost" onClick={onVoltar}>
            Voltar para Funcionalidades
          </Button>
        </div>
      ) : (
        <div className="flex flex-col gap-6 p-8">
          <form className="flex flex-col gap-6" onSubmit={handleSubmit} noValidate>
            <Card>
              <CardHeader title="Funcionalidade" description="A chave não muda: é por ela que o app a reconhece." />
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <InputControlled
                  control={control}
                  name="nome"
                  label="Nome"
                  placeholder="Ex.: Checklist do veículo"
                  disabled={isCarregando}
                />
                <Input label="Chave" value={chave} disabled readOnly />
                <InputControlled
                  control={control}
                  name="descricao"
                  label="Descrição (opcional)"
                  placeholder="Ex.: Checklist do veículo antes da viagem"
                  disabled={isCarregando}
                />
              </div>
            </Card>

            <div className="flex justify-end gap-3">
              <Button type="button" appearance="ghost" onClick={onVoltar} disabled={isSubmitting}>
                Cancelar
              </Button>
              <Button type="submit" isLoading={isSubmitting} disabled={isCarregando}>
                Salvar alterações
              </Button>
            </div>
          </form>

          {/* Fora do formulário: vincular ou desvincular já salva. */}
          <QuemRecebeCard {...quemRecebe} />
        </div>
      )}
    </section>
  );
};

/**
 * EXPORTS
 */
export default EditarFeatureFlagView;
