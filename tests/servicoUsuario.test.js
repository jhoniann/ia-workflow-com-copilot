const { ehMaiorDeIdade } = require('../src/servicoUsuario');

describe('Função ehMaiorDeIdade', () => {
  test('retorna verdadeiro quando a idade é maior ou igual a 18', () => {
    expect(ehMaiorDeIdade(18)).toBe(true);
    expect(ehMaiorDeIdade(25)).toBe(true);
  });

  test('retorna falso quando a idade é menor que 18', () => {
    expect(ehMaiorDeIdade(17)).toBe(false);
  });
});
