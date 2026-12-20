/**
 * IMPORTS
 */

const SEM_VALOR = "N/A";

const dataCurta = new Intl.DateTimeFormat("pt-BR", { timeZone: "UTC" });
const dataHora = new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeStyle: "short" });

/** "2028-05-10" → "10/05/2028". Data sem horário: lida em UTC para não voltar um dia. */
const formatarDataDoCalendario = (data: string | null) =>
  data ? dataCurta.format(new Date(`${data}T00:00:00Z`)) : SEM_VALOR;

/** Instante ISO → "10/05/2028, 14:30" no fuso do navegador. */
const formatarDataHora = (instante: string | null) => (instante ? dataHora.format(new Date(instante)) : SEM_VALOR);

const MILISSEGUNDOS_POR_MINUTO = 60_000;
const MINUTOS_POR_HORA = 60;

/** 30 → "30min"; 122 → "2h 02min", igual ao app. */
const formatarDuracao = (minutos: number) => {
  const horas = Math.floor(minutos / MINUTOS_POR_HORA);
  const resto = String(minutos % MINUTOS_POR_HORA).padStart(2, "0");
  return horas > 0 ? `${horas}h ${resto}min` : `${minutos}min`;
};

/** Minutos entre dois instantes ISO; sem o fim (em andamento), até `agora`. */
const minutosEntre = (inicio: string, fim: string | null, agora = Date.now()) =>
  Math.max(0, Math.floor(((fim ? Date.parse(fim) : agora) - Date.parse(inicio)) / MILISSEGUNDOS_POR_MINUTO));

/** Dias de hoje (no fuso do navegador) até uma data sem horário; negativo se já passou. */
const diasAte = (data: string, hoje = new Date()) => {
  const alvo = Date.parse(`${data}T00:00:00Z`);
  const inicioDeHoje = Date.UTC(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());
  return Math.round((alvo - inicioDeHoje) / 86_400_000);
};

/**
 * EXPORTS
 */
export { diasAte, formatarDataDoCalendario, formatarDataHora, formatarDuracao, minutosEntre, SEM_VALOR };
