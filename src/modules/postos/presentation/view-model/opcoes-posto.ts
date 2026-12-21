/**
 * IMPORTS
 */

/** Uma opção de um campo de seleção do formulário. */
type OpcaoSelecao = {
  value: string;
  label: string;
};

/** Siglas das UFs (o backend só aceita estas). */
const UFS: OpcaoSelecao[] = [
  "AC",
  "AL",
  "AM",
  "AP",
  "BA",
  "CE",
  "DF",
  "ES",
  "GO",
  "MA",
  "MG",
  "MS",
  "MT",
  "PA",
  "PB",
  "PE",
  "PI",
  "PR",
  "RJ",
  "RN",
  "RO",
  "RR",
  "RS",
  "SC",
  "SE",
  "SP",
  "TO",
].map((uf) => ({ value: uf, label: uf }));

/**
 * EXPORTS
 */
export type { OpcaoSelecao };
export { UFS };
