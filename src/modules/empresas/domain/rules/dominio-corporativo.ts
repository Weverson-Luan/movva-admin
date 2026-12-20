/**
 * IMPORTS
 */

/**
 * Provedores de e-mail pessoal: um contato da empresa num deles não diz qual é o domínio da
 * empresa (ex.: contato@gmail.com não faz do motorista "joselucas@gmail.com").
 */
const PROVEDORES_PUBLICOS = new Set([
  "gmail.com",
  "googlemail.com",
  "hotmail.com",
  "hotmail.com.br",
  "outlook.com",
  "outlook.com.br",
  "live.com",
  "msn.com",
  "yahoo.com",
  "yahoo.com.br",
  "icloud.com",
  "me.com",
  "uol.com.br",
  "bol.com.br",
  "terra.com.br",
  "ig.com.br",
]);

/**
 * Domínio corporativo tirado do e-mail de contato da empresa: o que vem depois do @, em
 * minúsculas. null quando a empresa não tem e-mail ou usa um provedor público.
 */
const extrairDominioCorporativo = (emailDaEmpresa: string | null | undefined): string | null => {
  const dominio = emailDaEmpresa?.trim().toLowerCase().split("@")[1];
  if (!dominio?.includes(".") || PROVEDORES_PUBLICOS.has(dominio)) return null;
  return dominio;
};

/**
 * Junta o que foi digitado com o domínio: sem @, completa (`joselucas` → `joselucas@dominio`);
 * com @, é um e-mail completo e vai como está. Vazio continua vazio.
 */
const completarEmail = (digitado: string, dominio: string | null): string => {
  const valor = digitado.trim();
  if (valor === "" || valor.includes("@") || !dominio) return valor;
  return `${valor}@${dominio}`;
};

/**
 * EXPORTS
 */
export { completarEmail, extrairDominioCorporativo };
