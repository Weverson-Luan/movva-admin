/**
 * IMPORTS
 */
import { useState } from "react";
import {
  EXTENSOES_ACEITAS,
  MAXIMO_DE_ANEXOS,
  motivoDosAnexosInvalidos,
  tipoDoAnexo,
} from "@/modules/notificacoes/domain/rules/conferir-anexos";
import type { AnexoParaEnviar } from "@/modules/notificacoes/domain/use-cases/enviar-notificacao.service";
import {
  formatarTamanho,
  formatarTempoDeMidia,
  TIPO_ANEXO_LABEL,
} from "@/modules/notificacoes/presentation/view-model/opcoes-notificacao";
import type { TipoAnexoNotificacao } from "@/shared/interfaces/http/notificacoes/notificacao";
import { lerDuracaoDaMidia } from "@/shared/utils/midia/ler-duracao-da-midia";

/** Linha de um anexo escolhido, já pronta para exibir. */
type AnexoItem = {
  id: string;
  tipo: TipoAnexoNotificacao;
  nome: string;
  /** "Vídeo · 1:35 · 12,4 MB", como o motorista vê. */
  detalhe: string;
};

type AnexosViewModel = {
  anexos: AnexoItem[];
  extensoesAceitas: string;
  /** Lendo a duração dos arquivos que acabaram de ser escolhidos. */
  isLendo: boolean;
  isCheio: boolean;
  erro: string | null;
  onEscolher: (arquivos: File[]) => void;
  onRemover: (anexoId: string) => void;
};

type AnexoEscolhido = AnexoParaEnviar & { id: string; tipo: TipoAnexoNotificacao };

const lerAnexo = async (arquivo: File, posicao: number): Promise<AnexoEscolhido[]> => {
  const tipo = tipoDoAnexo(arquivo.name);
  if (!tipo) return [];
  const duracaoEmSegundos = tipo === "video" || tipo === "audio" ? await lerDuracaoDaMidia(arquivo, tipo) : null;
  return [{ id: `anexo-${Date.now()}-${posicao}`, tipo, arquivo, duracaoEmSegundos }];
};

const toAnexoItem = ({ id, tipo, arquivo, duracaoEmSegundos }: AnexoEscolhido): AnexoItem => ({
  id,
  tipo,
  nome: arquivo.name,
  detalhe: [
    TIPO_ANEXO_LABEL[tipo],
    duracaoEmSegundos === null ? null : formatarTempoDeMidia(duracaoEmSegundos),
    formatarTamanho(arquivo.size),
  ]
    .filter(Boolean)
    .join(" · "),
});

/** Os arquivos da notificação: confere, lê a duração e guarda na ordem em que o app mostra. */
const useAnexosViewModel = (): { campo: AnexosViewModel; anexosParaEnviar: AnexoParaEnviar[] } => {
  const [escolhidos, setEscolhidos] = useState<AnexoEscolhido[]>([]);
  const [isLendo, setIsLendo] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const onEscolher = async (arquivos: File[]) => {
    const motivo = motivoDosAnexosInvalidos(arquivos, escolhidos.length);
    setErro(motivo);
    if (motivo) return;

    setIsLendo(true);
    const novos = (await Promise.all(arquivos.map(lerAnexo))).flat();
    setEscolhidos((atuais) => [...atuais, ...novos]);
    setIsLendo(false);
  };

  return {
    campo: {
      anexos: escolhidos.map(toAnexoItem),
      extensoesAceitas: EXTENSOES_ACEITAS,
      isLendo,
      isCheio: escolhidos.length >= MAXIMO_DE_ANEXOS,
      erro,
      onEscolher: (arquivos) => void onEscolher(arquivos),
      onRemover: (anexoId) => {
        setEscolhidos((atuais) => atuais.filter(({ id }) => id !== anexoId));
        setErro(null);
      },
    },
    anexosParaEnviar: escolhidos.map(({ arquivo, duracaoEmSegundos }) => ({ arquivo, duracaoEmSegundos })),
  };
};

/**
 * EXPORTS
 */
export type { AnexoItem, AnexosViewModel };
export { useAnexosViewModel };
