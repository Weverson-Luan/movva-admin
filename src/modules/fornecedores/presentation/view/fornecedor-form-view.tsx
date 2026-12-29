/**
 * IMPORTS
 */
import type { FC, FormEvent, ReactNode } from "react";
import type { FornecedorFormViewModel } from "@/modules/fornecedores/presentation/view-model/use-fornecedor-form-view-model";
import { Button } from "@/shared/components/ui/button";
import { Card, CardHeader } from "@/shared/components/ui/card";
import { ConfirmDialog } from "@/shared/components/ui/confirm-dialog";
import { InputControlled } from "@/shared/components/ui/input/input-controlled";
import { PageHeader } from "@/shared/components/ui/page-header";
import { SelectControlled } from "@/shared/components/ui/select/select-controlled";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { formatarCep, formatarCnpj, formatarTelefone } from "@/shared/utils/mascaras";

const Secao = ({ titulo, descricao, children }: { titulo: string; descricao: string; children: ReactNode }) => {
  return (
    <Card>
      <CardHeader title={titulo} description={descricao} />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">{children}</div>
    </Card>
  );
};

const FornecedorFormView: FC<FornecedorFormViewModel> = ({
  titulo,
  subtitulo,
  textoSalvar,
  control,
  ramos,
  ufs,
  isEscolhendoEmpresa,
  empresas,
  isCarregandoEmpresas,
  isCarregando,
  isSubmitting,
  onCancelar,
  onSubmit,
  confirmacao,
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
        <Secao titulo="Fornecedor" descricao="Como o fornecedor aparece para o motorista ao lançar manutenção.">
          <InputControlled
            control={control}
            name="nomeFantasia"
            label="Nome fantasia"
            placeholder="Ex.: Oficina do Pedro"
            autoFocus
          />
          <InputControlled
            control={control}
            name="razaoSocial"
            label="Razão social (opcional)"
            placeholder="Ex.: Pedro Mecânica Diesel Ltda"
          />
          <SelectControlled
            control={control}
            name="tipo"
            label="Ramo (opcional)"
            placeholder="Selecione o ramo"
            options={ramos}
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
            placeholder="contato@oficina.com.br"
            autoCapitalize="none"
            spellCheck={false}
          />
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
        </Secao>

        <Secao titulo="Endereço (opcional)" descricao="Ajuda o motorista a achar o fornecedor certo na lista do app.">
          <InputControlled
            control={control}
            name="endereco.cep"
            label="CEP"
            placeholder="00000-000"
            inputMode="numeric"
            formatar={formatarCep}
          />
          <InputControlled control={control} name="endereco.rua" label="Rua" placeholder="Ex.: Rua das Oficinas" />
          <InputControlled control={control} name="endereco.numero" label="Número" placeholder="Ex.: 120 ou S/N" />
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

      <ConfirmDialog
        aberto={confirmacao.aberto}
        titulo={confirmacao.titulo}
        descricao={confirmacao.descricao}
        textoConfirmar={confirmacao.textoConfirmar}
        textoCancelar="Continuar preenchendo"
        isConfirmando={isSubmitting}
        onConfirmar={confirmacao.onConfirmar}
        onCancelar={confirmacao.onVoltar}
      />
    </section>
  );
};

/**
 * EXPORTS
 */
export default FornecedorFormView;
