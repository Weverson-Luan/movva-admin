/**
 * IMPORTS
 */
import { ArrowLeft } from "lucide-react";
import type { FC, FormEvent, ReactNode } from "react";
import { CampoDetalhe } from "@/modules/motoristas/components/campo-detalhe";
import { HistoricoTabela } from "@/modules/motoristas/components/historico-tabela";
import { MotoristaFoto } from "@/modules/motoristas/components/motorista-foto";
import { SituacaoBadge } from "@/modules/motoristas/components/situacao-badge";
import type {
  DetalheMotoristaViewModel,
  SecaoDetalhe,
} from "@/modules/motoristas/presentation/view-model/use-detalhe-motorista-view-model";
import type { AvaliacaoDaManutencao } from "@/modules/motoristas/presentation/view-model/use-historico-motorista-view-model";
import { Button } from "@/shared/components/ui/button";
import { Card, CardHeader } from "@/shared/components/ui/card";
import { ConfirmDialog } from "@/shared/components/ui/confirm-dialog";
import { Input } from "@/shared/components/ui/input";
import { InputControlled } from "@/shared/components/ui/input/input-controlled";
import { PageHeader } from "@/shared/components/ui/page-header";
import { SelectControlled } from "@/shared/components/ui/select/select-controlled";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { Tabs } from "@/shared/components/ui/tabs";
import { formatarCpf, formatarTelefone } from "@/shared/utils/mascaras";

const SECOES_CARREGANDO = 4;

const Secao = ({ titulo, descricao, campos }: SecaoDetalhe) => {
  return (
    <Card>
      <CardHeader title={titulo} description={descricao} />
      <dl className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {campos.map((item) => (
          <CampoDetalhe key={item.rotulo} {...item} />
        ))}
      </dl>
    </Card>
  );
};

const SecaoEdicao = ({ titulo, descricao, children }: { titulo: string; descricao: string; children: ReactNode }) => {
  return (
    <Card>
      <CardHeader title={titulo} description={descricao} />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">{children}</div>
    </Card>
  );
};

// Login, empresa e veículo não mudam por aqui: a edição mostra só o que o gestor pode alterar.
const FormularioEdicao = ({
  control,
  categoriasCnh,
  situacoes,
  isSalvando,
  onCancelarEdicao,
  onSalvar,
}: Pick<
  DetalheMotoristaViewModel,
  "control" | "categoriasCnh" | "situacoes" | "isSalvando" | "onCancelarEdicao" | "onSalvar"
>) => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSalvar();
  };

  return (
    <form className="flex flex-col gap-6" onSubmit={handleSubmit} noValidate>
      <SecaoEdicao titulo="Dados pessoais" descricao="Nome e formas de contato.">
        <InputControlled control={control} name="nome" label="Nome completo" autoFocus />
        <InputControlled
          control={control}
          name="email"
          label="E-mail (opcional)"
          placeholder="motorista@empresa.com.br"
          type="email"
          autoCapitalize="none"
          spellCheck={false}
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
      </SecaoEdicao>

      <SecaoEdicao titulo="Vínculo com a empresa" descricao="Situação, matrícula e admissão.">
        <SelectControlled control={control} name="situacao" label="Situação" options={situacoes} />
        <InputControlled control={control} name="matricula" label="Matrícula (opcional)" placeholder="Ex.: MOT-001" />
        <InputControlled control={control} name="dataAdmissao" label="Data de admissão (opcional)" type="date" />
      </SecaoEdicao>

      <SecaoEdicao titulo="CNH" descricao="Carteira de habilitação.">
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
      </SecaoEdicao>

      <div className="flex justify-end gap-3">
        <Button type="button" appearance="ghost" onClick={onCancelarEdicao} disabled={isSalvando}>
          Cancelar
        </Button>
        <Button type="submit" isLoading={isSalvando}>
          Salvar alterações
        </Button>
      </div>
    </form>
  );
};

const Carregando = () => {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[18rem_1fr]">
      <Card className="flex flex-col items-center gap-4">
        <Skeleton className="size-28 rounded-full" />
        <Skeleton className="h-5 w-40" />
        <Skeleton className="h-4 w-24" />
      </Card>
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {Array.from({ length: SECOES_CARREGANDO }, (_, indice) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: placeholders fixos, sem identidade
          <Card key={indice} className="flex flex-col gap-4">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </Card>
        ))}
      </div>
    </div>
  );
};

const DialogoAvaliacao = ({
  aberto,
  isReprovacao,
  titulo,
  descricao,
  textoConfirmar,
  motivo,
  erroMotivo,
  maximoDoMotivo,
  isConfirmando,
  onTrocarMotivo,
  onConfirmar,
  onCancelar,
}: AvaliacaoDaManutencao) => {
  return (
    <ConfirmDialog
      aberto={aberto}
      titulo={titulo}
      descricao={descricao}
      textoConfirmar={textoConfirmar}
      tom={isReprovacao ? "danger" : "primary"}
      isConfirmando={isConfirmando}
      onConfirmar={onConfirmar}
      onCancelar={onCancelar}
    >
      {isReprovacao ? (
        <Input
          label="Motivo da reprovação"
          placeholder="Ex.: valor acima do orçado"
          value={motivo}
          maxLength={maximoDoMotivo}
          error={erroMotivo}
          disabled={isConfirmando}
          onChange={(event) => onTrocarMotivo(event.target.value)}
          className="mt-4"
        />
      ) : null}
    </ConfirmDialog>
  );
};

const DetalheMotoristaView: FC<DetalheMotoristaViewModel> = ({
  isLoading,
  aba,
  abas,
  onTrocarAba,
  tabelaHistorico,
  avaliacaoManutencao,
  isNaoEncontrado,
  perfil,
  secoes,
  isEnviandoFoto,
  onSelecionarFoto,
  onVoltar,
  isEditando,
  control,
  categoriasCnh,
  situacoes,
  isSalvando,
  onCancelarEdicao,
  onSalvar,
}) => {
  return (
    <section>
      <PageHeader title="Motorista" subtitle="Cadastro, atividades, assinaturas, abastecimentos e manutenções" />

      <div className="flex flex-col gap-6 p-8">
        <div>
          <Button appearance="ghost" onClick={onVoltar}>
            <ArrowLeft size={18} aria-hidden />
            Voltar para motoristas
          </Button>
        </div>

        {isLoading ? <Carregando /> : null}

        {isNaoEncontrado ? (
          <Card>
            <p className="text-sm text-muted">Não foi possível carregar este motorista.</p>
          </Card>
        ) : null}

        {perfil ? (
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[18rem_1fr]">
            <Card className="flex flex-col items-center gap-4 text-center lg:sticky lg:top-8">
              <MotoristaFoto
                nome={perfil.nome}
                foto={perfil.foto}
                isEnviandoFoto={isEnviandoFoto}
                onSelecionarFoto={onSelecionarFoto}
              />
              <div className="flex flex-col items-center gap-2">
                <h2 className="text-lg font-semibold text-text">{perfil.nome}</h2>
                <SituacaoBadge situacao={perfil.situacao} />
                {perfil.resumo ? <p className="text-sm text-muted">{perfil.resumo}</p> : null}
              </div>
            </Card>

            <div className="flex min-w-0 flex-col gap-6">
              <Tabs label="Seções do motorista" tabs={abas} value={aba} onChange={onTrocarAba} />

              {tabelaHistorico ? <HistoricoTabela {...tabelaHistorico} /> : null}

              {!tabelaHistorico && isEditando ? (
                <FormularioEdicao
                  control={control}
                  categoriasCnh={categoriasCnh}
                  situacoes={situacoes}
                  isSalvando={isSalvando}
                  onCancelarEdicao={onCancelarEdicao}
                  onSalvar={onSalvar}
                />
              ) : null}

              {!tabelaHistorico && !isEditando ? (
                <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
                  {secoes.map((secao) => (
                    <Secao key={secao.titulo} {...secao} />
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>
      <DialogoAvaliacao {...avaliacaoManutencao} />
    </section>
  );
};

/**
 * EXPORTS
 */
export default DetalheMotoristaView;
