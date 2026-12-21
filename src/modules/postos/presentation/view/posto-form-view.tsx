/**
 * IMPORTS
 */
import type { FC, FormEvent, ReactNode } from "react";
import type { PostoFormViewModel } from "@/modules/postos/presentation/view-model/use-posto-form-view-model";
import { Button } from "@/shared/components/ui/button";
import { Card, CardHeader } from "@/shared/components/ui/card";
import { InputControlled } from "@/shared/components/ui/input/input-controlled";
import { PageHeader } from "@/shared/components/ui/page-header";
import { SelectControlled } from "@/shared/components/ui/select/select-controlled";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { SwitchControlled } from "@/shared/components/ui/switch/switch-controlled";
import { formatarCep, formatarCnpj, formatarTelefone } from "@/shared/utils/mascaras";

const Secao = ({ titulo, descricao, children }: { titulo: string; descricao: string; children: ReactNode }) => {
  return (
    <Card>
      <CardHeader title={titulo} description={descricao} />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">{children}</div>
    </Card>
  );
};

const PostoFormView: FC<PostoFormViewModel> = ({
  titulo,
  subtitulo,
  textoSalvar,
  control,
  ufs,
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
        <div className="flex flex-col gap-6 p-8">
          <Skeleton className="h-64 w-full rounded-brand-lg" />
          <Skeleton className="h-64 w-full rounded-brand-lg" />
        </div>
      </section>
    );
  }

  return (
    <section>
      <PageHeader title={titulo} subtitle={subtitulo} />

      <form className="flex flex-col gap-6 p-8" onSubmit={handleSubmit} noValidate>
        <Secao titulo="Posto" descricao="Como o posto aparece para o motorista no abastecimento.">
          <InputControlled
            control={control}
            name="nomeFantasia"
            label="Nome"
            placeholder="Ex.: Posto Graal Contagem"
            autoFocus
          />
          <InputControlled
            control={control}
            name="razaoSocial"
            label="Razão social (opcional)"
            placeholder="Ex.: Auto Posto Graal Ltda"
          />
          <InputControlled
            control={control}
            name="cnpj"
            label="CNPJ (opcional)"
            placeholder="00.000.000/0000-00"
            inputMode="numeric"
            formatar={formatarCnpj}
          />
          <InputControlled
            control={control}
            name="bandeira"
            label="Bandeira (opcional)"
            placeholder="Ex.: Petrobras, Shell, Ipiranga"
          />
          <InputControlled control={control} name="rede" label="Rede (opcional)" placeholder="Ex.: Graal" />
          <InputControlled
            control={control}
            name="telefone"
            label="Telefone (opcional)"
            placeholder="(00) 0000-0000"
            type="tel"
            formatar={formatarTelefone}
          />
          <InputControlled
            control={control}
            name="email"
            label="E-mail (opcional)"
            placeholder="contato@posto.com.br"
            autoCapitalize="none"
            spellCheck={false}
          />
          <div className="flex items-center justify-between gap-4 rounded-brand border border-border px-4 py-3">
            <div className="flex flex-col">
              <span className="text-sm font-medium text-text">Conveniado</span>
              <span className="text-xs text-muted">Abastecimento faturado para a empresa.</span>
            </div>
            <SwitchControlled control={control} name="conveniado" label="Conveniado" />
          </div>
        </Secao>

        <Secao titulo="Endereço (opcional)" descricao="Ajuda o motorista a achar o posto certo na lista do app.">
          <InputControlled
            control={control}
            name="endereco.cep"
            label="CEP"
            placeholder="00000-000"
            inputMode="numeric"
            formatar={formatarCep}
          />
          <InputControlled
            control={control}
            name="endereco.rua"
            label="Rua"
            placeholder="Ex.: Av. João César de Oliveira"
          />
          <InputControlled control={control} name="endereco.numero" label="Número" placeholder="Ex.: 1500 ou S/N" />
          <InputControlled
            control={control}
            name="endereco.complemento"
            label="Complemento (opcional)"
            placeholder="Ex.: Galpão 2, Sala 10"
          />
          <InputControlled control={control} name="endereco.bairro" label="Bairro" placeholder="Ex.: Centro" />
          <InputControlled control={control} name="endereco.cidade" label="Cidade" placeholder="Ex.: Betim" />
          <SelectControlled
            control={control}
            name="endereco.uf"
            label="UF"
            placeholder="Selecione a UF"
            options={ufs}
          />
        </Secao>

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
export default PostoFormView;
