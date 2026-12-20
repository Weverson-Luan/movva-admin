/**
 * IMPORTS
 */
import { Eye, EyeOff } from "lucide-react";
import type { FC, FormEvent, ReactNode } from "react";
import type { NovoMotoristaViewModel } from "@/modules/motoristas/presentation/view-model/use-novo-motorista-view-model";
import { Button } from "@/shared/components/ui/button";
import { Card, CardHeader } from "@/shared/components/ui/card";
import { Input } from "@/shared/components/ui/input";
import { InputControlled } from "@/shared/components/ui/input/input-controlled";
import { PageHeader } from "@/shared/components/ui/page-header";
import { SelectControlled } from "@/shared/components/ui/select/select-controlled";
import { formatarCpf, formatarTelefone } from "@/shared/utils/mascaras";

const Secao = ({ titulo, descricao, children }: { titulo: string; descricao: string; children: ReactNode }) => {
  return (
    <Card>
      <CardHeader title={titulo} description={descricao} />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">{children}</div>
    </Card>
  );
};

const NovoMotoristaView: FC<NovoMotoristaViewModel> = ({
  titulo,
  subtitulo,
  control,
  empresaFixa,
  empresas,
  isCarregandoEmpresas,
  sufixoEmail,
  placeholderEmail,
  categoriasCnh,
  isSenhaVisivel,
  isSubmitting,
  onAlternarSenha,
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
        <Secao titulo="Acesso ao app" descricao="O motorista entra no app com este usuário e senha.">
          <InputControlled
            control={control}
            name="nome"
            label="Nome completo"
            placeholder="Ex.: Carlos Pereira da Silva"
            autoFocus
          />
          <InputControlled
            control={control}
            name="usuario"
            label="Usuário"
            placeholder="nome.sobrenome"
            autoCapitalize="none"
            autoComplete="off"
          />
          <InputControlled
            control={control}
            name="senha"
            label="Senha inicial"
            placeholder="Mínimo de 8 caracteres"
            type={isSenhaVisivel ? "text" : "password"}
            autoComplete="new-password"
            trailing={
              <button
                type="button"
                onClick={onAlternarSenha}
                className="text-muted transition-colors hover:text-text"
                aria-label={isSenhaVisivel ? "Esconder senha" : "Mostrar senha"}
              >
                {isSenhaVisivel ? <EyeOff size={18} aria-hidden /> : <Eye size={18} aria-hidden />}
              </button>
            }
          />
          <InputControlled
            control={control}
            name="email"
            label="E-mail (opcional)"
            placeholder={placeholderEmail}
            autoCapitalize="none"
            autoComplete="off"
            spellCheck={false}
            trailing={sufixoEmail ? <span className="shrink-0 text-sm text-muted">{sufixoEmail}</span> : undefined}
          />
          <InputControlled
            control={control}
            name="cpf"
            label="CPF (opcional)"
            placeholder="000.000.000-00"
            inputMode="numeric"
            formatar={formatarCpf}
          />
          <InputControlled
            control={control}
            name="telefone"
            label="Telefone (opcional)"
            placeholder="(00) 00000-0000"
            type="tel"
            formatar={formatarTelefone}
          />
        </Secao>

        <Secao titulo="Dados do motorista" descricao="Empresa, matrícula e habilitação.">
          {empresaFixa ? (
            <Input label="Empresa" value={empresaFixa} readOnly disabled />
          ) : (
            <SelectControlled
              control={control}
              name="empresaId"
              label="Empresa"
              placeholder={isCarregandoEmpresas ? "Carregando empresas…" : "Selecione a empresa"}
              options={empresas}
              disabled={isCarregandoEmpresas}
            />
          )}
          <InputControlled control={control} name="matricula" label="Matrícula (opcional)" placeholder="Ex.: MOT-001" />
          <InputControlled
            control={control}
            name="cnhNumero"
            label="Número da CNH (opcional)"
            placeholder="00000000000"
            inputMode="numeric"
          />
          <SelectControlled
            control={control}
            name="cnhCategoria"
            label="Categoria da CNH (opcional)"
            placeholder="Sem categoria"
            options={categoriasCnh}
          />
          <InputControlled control={control} name="cnhValidade" label="Validade da CNH (opcional)" type="date" />
          <InputControlled control={control} name="dataAdmissao" label="Data de admissão (opcional)" type="date" />
        </Secao>

        <div className="flex justify-end gap-3">
          <Button type="button" appearance="ghost" onClick={onCancelar} disabled={isSubmitting}>
            Cancelar
          </Button>
          <Button type="submit" isLoading={isSubmitting}>
            Cadastrar motorista
          </Button>
        </div>
      </form>
    </section>
  );
};

/**
 * EXPORTS
 */
export default NovoMotoristaView;
