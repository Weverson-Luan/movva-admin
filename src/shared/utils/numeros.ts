/**
 * IMPORTS
 */

const reais = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const litros = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 });
const inteiro = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 0 });

/** 280.5 → "R$ 280,50" */
const formatarReais = (valor: number) => reais.format(valor);

/** 45.3 → "45,3 L" */
const formatarLitros = (valor: number) => `${litros.format(valor)} L`;

/** 123456 → "123.456 km" */
const formatarQuilometros = (valor: number) => `${inteiro.format(valor)} km`;

/**
 * EXPORTS
 */
export { formatarLitros, formatarQuilometros, formatarReais };
