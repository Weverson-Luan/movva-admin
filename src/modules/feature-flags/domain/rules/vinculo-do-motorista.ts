/** O motorista recebe a funcionalidade: vale o valor próprio dele; sem ele (null), o da empresa. */
const motoristaRecebe = (ativoDoMotorista: boolean | null, isAtivaNaEmpresa: boolean) =>
  ativoDoMotorista ?? isAtivaNaEmpresa;

/**
 * Valor próprio que vincula ou desvincula o motorista. Desvincular apaga o valor próprio (null), menos
 * com a funcionalidade ligada na empresa: aí seguir a empresa a manteria ligada para ele.
 */
const valorDoVinculo = (isVinculado: boolean, isAtivaNaEmpresa: boolean): boolean | null => {
  if (isVinculado) return true;
  return isAtivaNaEmpresa ? false : null;
};

/**
 * EXPORTS
 */
export { motoristaRecebe, valorDoVinculo };
