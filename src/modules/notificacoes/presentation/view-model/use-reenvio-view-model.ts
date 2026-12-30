/**
 * IMPORTS
 */
import { useMemo, useState } from "react";
import { useMotoristasForaDoEnvio } from "@/modules/notificacoes/presentation/hooks/use-motoristas-fora-do-envio";
import { useReenviarNotificacao } from "@/modules/notificacoes/presentation/hooks/use-reenviar-notificacao";
import { contarMotoristas } from "@/modules/notificacoes/presentation/view-model/opcoes-notificacao";
import type { DestinatarioItem } from "@/modules/notificacoes/presentation/view-model/use-nova-notificacao-view-model";
import { filtrarMotoristas } from "@/shared/domain/rules/filtrar-motoristas";
import type { PaginacaoDaLista } from "@/shared/presentation/hooks/use-paginacao-da-lista";
import { usePaginacaoLocal } from "@/shared/presentation/hooks/use-paginacao-local";
import { SEM_VALOR } from "@/shared/utils/datas";
import { showSuccessToast } from "@/shared/utils/toast";

type ReenvioViewModel = {
  descricao: string;
  isLoading: boolean;
  /** Sem ninguém de fora, a busca, a lista e o botão não aparecem. */
  temMotoristas: boolean;
  busca: string;
  onBuscar: (busca: string) => void;
  /** Só os da página atual. */
  motoristas: DestinatarioItem[];
  paginacao: PaginacaoDaLista;
  onAlternarMotorista: (motoristaId: string, isEscolhido: boolean) => void;
  isTodosEscolhidos: boolean;
  onAlternarTodos: () => void;
  /** "Reenviar para 2 motoristas". */
  textoReenviar: string;
  isPodeReenviar: boolean;
  onReenviar: () => void;
  confirmacao: { aberta: boolean; descricao: string; onConfirmar: () => void; onCancelar: () => void };
  isReenviando: boolean;
};

/** Quem ficou sem a notificação e o reenvio para os escolhidos. */
const useReenvioViewModel = (notificacaoId: string, tituloDaNotificacao: string | null): ReenvioViewModel => {
  const [busca, setBusca] = useState("");
  const [marcados, setMarcados] = useState<string[]>([]);
  const [isConfirmando, setIsConfirmando] = useState(false);
  const { data, isLoading, isError } = useMotoristasForaDoEnvio(notificacaoId, tituloDaNotificacao !== null);
  const reenviarNotificacao = useReenviarNotificacao();

  // Só vale quem continua de fora: a lista muda depois de um reenvio.
  const escolhidos = useMemo(() => {
    const deFora = new Set((data ?? []).map(({ motoristaId }) => motoristaId));
    return marcados.filter((id) => deFora.has(id));
  }, [data, marcados]);

  const encontrados = useMemo<DestinatarioItem[]>(
    () =>
      filtrarMotoristas(data ?? [], busca).map(({ motoristaId, nome, matricula }) => ({
        motoristaId,
        nome,
        matricula: matricula ?? SEM_VALOR,
        isEscolhido: escolhidos.includes(motoristaId),
      })),
    [data, busca, escolhidos],
  );
  const { itens, paginacao } = usePaginacaoLocal(encontrados, "motoristas");

  const total = data?.length ?? 0;
  const isTodosEscolhidos = total > 0 && escolhidos.length === total;

  const montarDescricao = () => {
    if (isLoading) return "Carregando motoristas…";
    if (isError && !data) return "Não foi possível carregar os motoristas.";
    if (total === 0) return "Todos os motoristas ativos da empresa já têm esta notificação.";
    return `${contarMotoristas(total)} sem esta notificação. Quem recebeu e ainda não leu não aparece aqui.`;
  };

  const reenviar = () =>
    reenviarNotificacao.mutate(
      { notificacaoId, motoristaIds: escolhidos },
      {
        onSuccess: ({ totalMotoristas }) => {
          showSuccessToast(`Notificação reenviada para ${contarMotoristas(totalMotoristas)}.`);
          setMarcados([]);
        },
        onSettled: () => setIsConfirmando(false),
      },
    );

  return {
    descricao: montarDescricao(),
    isLoading,
    temMotoristas: total > 0,
    busca,
    onBuscar: (novaBusca) => {
      setBusca(novaBusca);
      paginacao.onIrParaPagina(1);
    },
    motoristas: itens,
    paginacao,
    onAlternarMotorista: (motoristaId, isEscolhido) =>
      setMarcados(isEscolhido ? [...escolhidos, motoristaId] : escolhidos.filter((id) => id !== motoristaId)),
    isTodosEscolhidos,
    onAlternarTodos: () => setMarcados(isTodosEscolhidos ? [] : (data ?? []).map(({ motoristaId }) => motoristaId)),
    textoReenviar: escolhidos.length > 0 ? `Reenviar para ${contarMotoristas(escolhidos.length)}` : "Reenviar",
    isPodeReenviar: escolhidos.length > 0,
    onReenviar: () => setIsConfirmando(true),
    confirmacao: {
      aberta: isConfirmando,
      descricao: `"${tituloDaNotificacao ?? ""}" vai para ${contarMotoristas(escolhidos.length)}, com o mesmo texto e os mesmos anexos. Depois de enviada, não dá para editar nem apagar.`,
      onConfirmar: reenviar,
      onCancelar: () => setIsConfirmando(false),
    },
    isReenviando: reenviarNotificacao.isPending,
  };
};

/**
 * EXPORTS
 */
export type { ReenvioViewModel };
export { useReenvioViewModel };
