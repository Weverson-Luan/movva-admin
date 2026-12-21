/**
 * IMPORTS
 */
import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo } from "react";
import { type Control, useForm } from "react-hook-form";
import { useNavigate, useSearchParams } from "react-router";
import { useEmpresasAtivas } from "@/modules/empresas/presentation/hooks/use-empresas-ativas";
import { useCriarFormaPagamento } from "@/modules/formas-pagamento/presentation/hooks/use-criar-forma-pagamento";
import {
  type NovaFormaPagamentoFormData,
  novaFormaPagamentoSchema,
} from "@/modules/formas-pagamento/presentation/schemas/nova-forma-pagamento.schema";
import type { OpcaoEmpresa } from "@/modules/formas-pagamento/presentation/view-model/use-formas-pagamento-view-model";
import { useSessionStore } from "@/shared/data/store/session/session-store";
import { ROUTES } from "@/shared/presentation/routes/routes";
import { showSuccessToast } from "@/shared/utils/toast";

type NovaFormaPagamentoViewModel = {
  titulo: string;
  subtitulo: string;
  aviso: string;
  control: Control<NovaFormaPagamentoFormData>;
  /** Admin (sem empresa na sessão) escolhe a empresa dona; gestor não vê o campo. */
  isEscolhendoEmpresa: boolean;
  empresas: OpcaoEmpresa[];
  isCarregandoEmpresas: boolean;
  isSubmitting: boolean;
  onCancelar: () => void;
  onSubmit: () => void;
};

/** Parâmetro da URL com a empresa que o admin já escolheu na lista. */
const PARAMETRO_EMPRESA = "empresaId";

const useNovaFormaPagamentoViewModel = (): NovaFormaPagamentoViewModel => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const criarFormaPagamento = useCriarFormaPagamento();

  // Gestor cria na própria empresa; admin escolhe (vem preenchida com a da lista, se houver).
  const empresaDaSessao = useSessionStore((state) => state.usuario?.empresa ?? null);
  const isEscolhendoEmpresa = empresaDaSessao === null;
  const empresasAtivas = useEmpresasAtivas(isEscolhendoEmpresa);

  const { control, handleSubmit, setError } = useForm<NovaFormaPagamentoFormData>({
    resolver: zodResolver(novaFormaPagamentoSchema),
    defaultValues: { nome: "", empresaId: searchParams.get(PARAMETRO_EMPRESA) ?? "" },
  });

  const empresas = useMemo<OpcaoEmpresa[]>(
    () =>
      (empresasAtivas.data ?? []).map((empresa) => ({
        value: empresa.id,
        label: empresa.nomeFantasia ?? empresa.razaoSocial,
      })),
    [empresasAtivas.data],
  );

  const onSubmit = handleSubmit((dados) => {
    if (isEscolhendoEmpresa && !dados.empresaId) {
      setError("empresaId", { message: "Selecione a empresa." });
      return;
    }

    criarFormaPagamento.mutate(
      { nome: dados.nome, empresaId: isEscolhendoEmpresa ? dados.empresaId : undefined },
      {
        onSuccess: (forma) => {
          showSuccessToast(`${forma.nome} criada. Já aparece para os motoristas depois que o app sincronizar.`);
          navigate(ROUTES.formasPagamento);
        },
      },
    );
  });

  return {
    titulo: "Nova forma de pagamento",
    subtitulo: empresaDaSessao
      ? (empresaDaSessao.nomeFantasia ?? empresaDaSessao.razaoSocial)
      : "Disponível só para a empresa escolhida.",
    aviso:
      "A forma nova vale só para esta empresa e nasce ligada; ela pode ser desligada depois na lista. As formas padrão do sistema continuam para todas as empresas.",
    control,
    isEscolhendoEmpresa,
    empresas,
    isCarregandoEmpresas: empresasAtivas.isLoading,
    isSubmitting: criarFormaPagamento.isPending,
    onCancelar: () => navigate(ROUTES.formasPagamento),
    onSubmit: () => void onSubmit(),
  };
};

/**
 * EXPORTS
 */
export type { NovaFormaPagamentoViewModel };
export { useNovaFormaPagamentoViewModel };
