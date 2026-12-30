/**
 * IMPORTS
 */

type MotoristaPesquisavel = {
  nome: string;
  matricula: string | null;
};

/** Sem acento e sem caixa: "jose" encontra "José". */
const semAcento = (texto: string) =>
  texto
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

/** Motoristas com o texto no nome ou na matrícula; busca vazia devolve todos. */
const filtrarMotoristas = <T extends MotoristaPesquisavel>(motoristas: T[], busca: string): T[] => {
  const procurado = semAcento(busca.trim());
  return motoristas.filter(({ nome, matricula }) => semAcento(`${nome} ${matricula ?? ""}`).includes(procurado));
};

/**
 * EXPORTS
 */
export { filtrarMotoristas };
