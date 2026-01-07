/**
 * Verifica se o usuário é maior de idade
 * @param {number} idade
 * @returns {boolean}
 */
function ehMaiorDeIdade(idade) {
  return idade >= 18;
}

module.exports = { ehMaiorDeIdade };
