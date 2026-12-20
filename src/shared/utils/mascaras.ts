/**
 * IMPORTS
 */

const somenteDigitos = (valor: string, limite: number) => valor.replace(/\D/g, "").slice(0, limite);

/** CPF enquanto digita: 000.000.000-00 (para nos 11 dígitos). */
const formatarCpf = (valor: string): string => {
  const digitos = somenteDigitos(valor, 11);
  return digitos
    .replace(/^(\d{3})(\d)/, "$1.$2")
    .replace(/^(\d{3})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d{1,2})$/, ".$1-$2");
};

/**
 * Telefone enquanto digita: (00) 0000-0000 com 10 dígitos e (00) 00000-0000 com 11 (celular).
 * O hífen acompanha o tamanho: fica sempre antes dos 4 últimos dígitos.
 */
const formatarTelefone = (valor: string): string => {
  const digitos = somenteDigitos(valor, 11);
  if (digitos.length <= 2) return digitos.length ? `(${digitos}` : "";
  const ddd = digitos.slice(0, 2);
  const numero = digitos.slice(2);
  if (numero.length <= 4) return `(${ddd}) ${numero}`;
  const corte = numero.length === 9 ? 5 : 4;
  return `(${ddd}) ${numero.slice(0, corte)}-${numero.slice(corte)}`;
};

/**
 * EXPORTS
 */
export { formatarCpf, formatarTelefone };
