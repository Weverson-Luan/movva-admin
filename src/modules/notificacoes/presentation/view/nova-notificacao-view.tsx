/**
 * IMPORTS
 */
import { Search } from "lucide-react";
import type { FC, FormEvent } from "react";
import { AnexosCampo } from "@/modules/notificacoes/components/anexos-campo";
import { SeletorDeDestinatarios } from "@/modules/notificacoes/components/seletor-de-destinatarios";
import type { NovaNotificacaoViewModel } from "@/modules/notificacoes/presentation/view-model/use-nova-notificacao-view-model";
import { Button } from "@/shared/components/ui/button";
import { Card, CardHeader } from "@/shared/components/ui/card";
import { ConfirmDialog } from "@/shared/components/ui/confirm-dialog";
import { Input } from "@/shared/components/ui/input";
import { InputControlled } from "@/shared/components/ui/input/input-controlled";
import { PageHeader } from "@/shared/components/ui/page-header";
import { Pagination } from "@/shared/components/ui/pagination";
import { SelectControlled } from "@/shared/components/ui/select/select-controlled";
import { SwitchControlled } from "@/shared/components/ui/switch/switch-controlled";
import { TextareaControlled } from "@/shared/components/ui/textarea/textarea-controlled";

const NovaNotificacaoView: FC<NovaNotificacaoViewModel> = ({
  titulo,
  subtitulo,
  control,
  assuntos,
  destinatarios,
  tamanhoMaximoDoTitulo,
  tamanhoMaximoDaMensagem,
  isEscolhendoEmpresa,
  empresas,
  isCarregandoEmpresas,
  anexos,
  ajudaAnexos,
  resumoDestinatarios,
  isEscolhendoMotoristas,
  isCarregandoMotoristas,
  busca,
  onBuscar,
  motoristas,
  textoVazio,
  paginacao,
  onAlternarMotorista,
  erroDestinatarios,
  confirmacao,
  isEnviando,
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
          <CardHeader title="Mensagem" description="O que o motorista lê no app." />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {isEscolhendoEmpresa ? (
              <SelectControlled
                control={control}
                name="empresaId"
                label="Empresa"
                placeholder={isCarregandoEmpresas ? "Carregando empresas…" : "Selecione a empresa"}
                options={empresas}
                disabled={isCarregandoEmpresas}
                className="md:col-span-2"
              />
            ) : null}
            <InputControlled
              control={control}
              name="titulo"
              label="Título"
              placeholder="Ex.: Doca 3 interditada"
              maxLength={tamanhoMaximoDoTitulo}
            />
            <SelectControlled control={control} name="tipo" label="Assunto" options={assuntos} />
            <TextareaControlled
              control={control}
              name="mensagem"
              label="Mensagem"
              placeholder="Ex.: Use a doca 5 até segunda ordem."
              maxLength={tamanhoMaximoDaMensagem}
              className="md:col-span-2"
            />
            <div className="flex items-center justify-between gap-4 rounded-brand border border-border px-4 py-3 md:col-span-2">
              <div className="flex flex-col">
                <span className="text-sm font-medium text-text">Exigir ciência com reconhecimento facial</span>
                <span className="text-xs text-muted">O app fica travado até o motorista confirmar com o rosto.</span>
              </div>
              <SwitchControlled
                control={control}
                name="exigeReconhecimentoFacial"
                label="Exigir ciência com reconhecimento facial"
              />
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader title="Anexos (opcional)" description={ajudaAnexos} />
          <AnexosCampo {...anexos} disabled={isEnviando} />
        </Card>

        <Card>
          <CardHeader title="Quem recebe" description={resumoDestinatarios} />
          <div className="flex flex-col gap-5">
            <SelectControlled control={control} name="destinatarios" label="Enviar para" options={destinatarios} />
            {isEscolhendoMotoristas ? (
              <>
                <Input
                  label="Buscar motorista"
                  type="search"
                  placeholder="Nome ou matrícula"
                  icon={<Search size={18} aria-hidden />}
                  value={busca}
                  onChange={(event) => onBuscar(event.target.value)}
                  onKeyDown={(event) => {
                    // Enter na busca não envia o formulário.
                    if (event.key === "Enter") event.preventDefault();
                  }}
                />
                <SeletorDeDestinatarios
                  motoristas={motoristas}
                  isLoading={isCarregandoMotoristas}
                  textoVazio={textoVazio}
                  onAlternarMotorista={onAlternarMotorista}
                />
                {paginacao.total > 0 ? <Pagination {...paginacao} /> : null}
              </>
            ) : null}
            {erroDestinatarios ? (
              <p role="alert" className="text-sm text-danger">
                {erroDestinatarios}
              </p>
            ) : null}
          </div>
        </Card>

        <div className="flex justify-end gap-3">
          <Button type="button" appearance="ghost" onClick={onCancelar} disabled={isEnviando}>
            Cancelar
          </Button>
          <Button type="submit" isLoading={isEnviando} disabled={anexos.isLendo || isCarregandoMotoristas}>
            Enviar notificação
          </Button>
        </div>
      </form>

      <ConfirmDialog
        aberto={confirmacao.aberta}
        titulo="Enviar notificação?"
        descricao={confirmacao.descricao}
        textoConfirmar="Enviar"
        tom="primary"
        isConfirmando={isEnviando}
        onConfirmar={confirmacao.onConfirmar}
        onCancelar={confirmacao.onCancelar}
      />
    </section>
  );
};

/**
 * EXPORTS
 */
export default NovaNotificacaoView;
