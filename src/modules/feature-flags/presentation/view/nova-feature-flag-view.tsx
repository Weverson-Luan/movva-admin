/**
 * IMPORTS
 */
import { Search } from "lucide-react";
import type { FC, FormEvent } from "react";
import { SeletorDeMotoristas } from "@/modules/feature-flags/components/seletor-de-motoristas";
import type { NovaFeatureFlagViewModel } from "@/modules/feature-flags/presentation/view-model/use-nova-feature-flag-view-model";
import { Button } from "@/shared/components/ui/button";
import { Card, CardHeader } from "@/shared/components/ui/card";
import { Input } from "@/shared/components/ui/input";
import { InputControlled } from "@/shared/components/ui/input/input-controlled";
import { PageHeader } from "@/shared/components/ui/page-header";
import { Pagination } from "@/shared/components/ui/pagination";
import { SelectControlled } from "@/shared/components/ui/select/select-controlled";

const NovaFeatureFlagView: FC<NovaFeatureFlagViewModel> = ({
  titulo,
  subtitulo,
  aviso,
  control,
  formatarChave,
  isEscolhendoEmpresa,
  empresas,
  isCarregandoEmpresas,
  resumoMotoristas,
  isCarregandoMotoristas,
  busca,
  onBuscar,
  motoristas,
  textoVazio,
  paginacao,
  onAlternarMotorista,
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
          <CardHeader
            title="Funcionalidade"
            description="O nome e a descrição podem mudar depois; a chave, que o app usa, não."
          />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <InputControlled
              control={control}
              name="nome"
              label="Nome"
              placeholder="Ex.: Checklist do veículo"
              autoFocus
            />
            <InputControlled
              control={control}
              name="chave"
              label="Chave"
              placeholder="Ex.: checklist_veiculo"
              formatar={formatarChave}
            />
            <InputControlled
              control={control}
              name="descricao"
              label="Descrição (opcional)"
              placeholder="Ex.: Checklist do veículo antes da viagem"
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
          </div>
        </Card>

        <Card>
          <CardHeader title="Quem recebe" description={resumoMotoristas} />
          <div className="flex flex-col gap-5">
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
            <SeletorDeMotoristas
              motoristas={motoristas}
              isLoading={isCarregandoMotoristas}
              textoVazio={textoVazio}
              onAlternarMotorista={onAlternarMotorista}
            />
            {paginacao.total > 0 ? <Pagination {...paginacao} /> : null}
          </div>
        </Card>

        <div className="flex justify-end gap-3">
          <Button type="button" appearance="ghost" onClick={onCancelar} disabled={isSubmitting}>
            Cancelar
          </Button>
          <Button type="submit" isLoading={isSubmitting}>
            Criar funcionalidade
          </Button>
        </div>
      </form>
    </section>
  );
};

/**
 * EXPORTS
 */
export default NovaFeatureFlagView;
