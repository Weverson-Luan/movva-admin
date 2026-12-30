/**
 * IMPORTS
 */
import { type FC, type FormEvent, useId } from "react";
import { DocumentoForm } from "@/modules/viagens/components/documento-form";
import { DocumentosLista } from "@/modules/viagens/components/documentos-lista";
import { EntregasCampos } from "@/modules/viagens/components/entregas-campos";
import type { NovaViagemViewModel } from "@/modules/viagens/presentation/view-model/use-nova-viagem-view-model";
import { Button } from "@/shared/components/ui/button";
import { Card, CardHeader } from "@/shared/components/ui/card";
import { InputControlled } from "@/shared/components/ui/input/input-controlled";
import { PageHeader } from "@/shared/components/ui/page-header";
import { SelectControlled } from "@/shared/components/ui/select/select-controlled";

const somenteDigitos = (valor: string) => valor.replace(/\D/g, "").slice(0, 7);

const NovaViagemView: FC<NovaViagemViewModel> = ({
  titulo,
  subtitulo,
  control,
  isEscolhendoEmpresa,
  empresas,
  motoristas,
  veiculos,
  placeholderEmpresa,
  placeholderMotorista,
  placeholderVeiculo,
  placeholderOdometro,
  onTrocarEmpresa,
  isEntregasLigadas,
  entregas,
  onAdicionarEntrega,
  onRemoverEntrega,
  onMoverEntrega,
  isDocumentosLigados,
  documentoForm,
  documentos,
  onRemoverDocumento,
  avisoDocumento,
  isSubmitting,
  onCancelar,
  onSubmit,
}) => {
  // O formulário de documento é outro <form>, ao lado: o botão de salvar fica fora e aponta para este.
  const formId = useId();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <section>
      <PageHeader title={titulo} subtitle={subtitulo} />

      <div className="flex flex-col gap-6 p-8">
        <form id={formId} className="flex flex-col gap-6" onSubmit={handleSubmit} noValidate>
          <Card>
            <CardHeader title="Viagem" description="Só aparecem motoristas e veículos ativos." />
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {isEscolhendoEmpresa ? (
                <div className="md:col-span-2" onChange={onTrocarEmpresa}>
                  <SelectControlled
                    control={control}
                    name="empresaId"
                    label="Empresa"
                    placeholder={placeholderEmpresa}
                    options={empresas}
                  />
                </div>
              ) : null}
              <SelectControlled
                control={control}
                name="motoristaId"
                label="Motorista"
                placeholder={placeholderMotorista}
                options={motoristas}
                disabled={motoristas.length === 0}
              />
              <SelectControlled
                control={control}
                name="veiculoId"
                label="Veículo"
                placeholder={placeholderVeiculo}
                options={veiculos}
                disabled={veiculos.length === 0}
              />
              <InputControlled
                control={control}
                name="codigoManifesto"
                label="Manifesto (opcional)"
                placeholder="Ex.: MDF-000123"
              />
              <InputControlled
                control={control}
                name="odometroInicio"
                label="Odômetro inicial (opcional)"
                placeholder={placeholderOdometro}
                inputMode="numeric"
                formatar={somenteDigitos}
              />
              <InputControlled control={control} name="origem" label="Origem (opcional)" placeholder="Ex.: Betim/MG" />
              <InputControlled
                control={control}
                name="destino"
                label="Destino (opcional)"
                placeholder="Ex.: Campinas/SP"
              />
              <InputControlled
                control={control}
                name="coordenadasInicio"
                label="Coordenadas da saída (opcional)"
                placeholder="-19.9678, -44.1983"
              />
            </div>
          </Card>

          {isEntregasLigadas ? (
            <Card>
              <CardHeader
                title="Entregas"
                description="Na ordem em que o motorista vai passar. Para o app desenhar o trajeto, informe as coordenadas de pelo menos dois pontos (copie do Google Maps)."
              />
              <EntregasCampos
                control={control}
                entregas={entregas}
                disabled={isSubmitting}
                onAdicionar={onAdicionarEntrega}
                onRemover={onRemoverEntrega}
                onMover={onMoverEntrega}
              />
            </Card>
          ) : null}
        </form>

        {isDocumentosLigados ? (
          <Card>
            <CardHeader
              title="Documentos (opcional)"
              description="MDF-e, CT-e, NF-e e outros. São enviados logo depois de criar a viagem."
            />
            <div className="flex flex-col gap-6">
              {documentos.length > 0 ? (
                <DocumentosLista documentos={documentos} onRemover={isSubmitting ? undefined : onRemoverDocumento} />
              ) : null}
              <DocumentoForm {...documentoForm} textoEnviar="Adicionar documento" isEnviando={isSubmitting} />
              {avisoDocumento ? (
                <p role="alert" className="text-sm text-danger">
                  {avisoDocumento}
                </p>
              ) : null}
            </div>
          </Card>
        ) : null}

        <div className="flex justify-end gap-3">
          <Button appearance="ghost" onClick={onCancelar} disabled={isSubmitting}>
            Cancelar
          </Button>
          <Button type="submit" form={formId} isLoading={isSubmitting}>
            Criar viagem
          </Button>
        </div>
      </div>
    </section>
  );
};

/**
 * EXPORTS
 */
export default NovaViagemView;
